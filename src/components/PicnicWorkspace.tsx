"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, Lock, RotateCcw, Sparkles } from "lucide-react";
import { formatLocalClock, resolveLightingPhase } from "@/lib/lighting";
import { createInitialMockBox, createInitialMockMemories } from "@/lib/mockData";
import {
  apiCheckSession,
  apiCreateMemory,
  apiDeleteMemory,
  apiFetchBoxAndMemories,
  apiSignOut,
  apiUpdateBox,
  apiUpdateMemory,
  apiUploadCompressedPhoto,
  loadDemoBoxData,
  resetDemoBoxData,
  saveDemoBoxData,
} from "@/lib/storage";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import type { CompressedPhotoResult } from "@/lib/imageCompression";
import type {
  BackendMode,
  Box,
  LightingOverride,
  Memory,
} from "@/types/picnic";
import { AmbientLightingBadge } from "@/components/AmbientLightingBadge";
import { PicnicBox3D } from "@/components/PicnicBox3D";
import { FocusCardModal } from "@/components/FocusCardModal";
import { AddMemoryModal } from "@/components/AddMemoryModal";
import { ExportBackupModal } from "@/components/ExportBackupModal";
import { PinGateModal } from "@/components/PinGateModal";
import { NewYearFireworks } from "@/components/NewYearFireworks";

export function PicnicWorkspace() {
  const [mode, setMode] = useState<BackendMode>("demo");
  const [lockedByPin, setLockedByPin] = useState(false);
  const [hasExistingBox, setHasExistingBox] = useState(false);
  const [magicAccessToken, setMagicAccessToken] = useState<string | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(true);

  const [box, setBox] = useState<Box>(() => createInitialMockBox());
  const [memories, setMemories] = useState<Memory[]>(() =>
    createInitialMockMemories()
  );
  const [isOpen, setIsOpen] = useState(false);

  const [lightingOverride, setLightingOverride] =
    useState<LightingOverride>("evening");
  const [nowDate, setNowDate] = useState<Date | null>(null);

  const [focusedMemoryId, setFocusedMemoryId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addInitialKind, setAddInitialKind] = useState<"photo" | "note">("photo");
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    setNowDate(new Date());
    const id = setInterval(() => {
      setNowDate(new Date());
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const activePhase = useMemo(
    () => resolveLightingPhase(lightingOverride, nowDate ?? new Date()),
    [lightingOverride, nowDate]
  );
  const clockText = nowDate ? formatLocalClock(nowDate) : "--:--";

  const loadSupabaseData = useCallback(async (token?: string) => {
    setLoading(true);
    try {
      const data = await apiFetchBoxAndMemories(token);
      setBox(data.box);
      setMemories(data.memories);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      try {
        const session = await apiCheckSession();
        if (cancelled) return;

        if (session.supabaseConfigured) {
          setMode("supabase");
          setHasExistingBox(session.hasExistingBox);

          if (session.authenticated) {
            setLockedByPin(false);
            await loadSupabaseData();
            return;
          }

          const sb = getSupabaseBrowserClient();
          if (sb) {
            const { data } = await sb.auth.getSession();
            const token = data.session?.access_token;
            if (token && !cancelled) {
              setMagicAccessToken(token);
              try {
                await loadSupabaseData(token);
                setLockedByPin(false);
                return;
              } catch {
                // Fall through to PIN gate
              }
            }
          }

          setLockedByPin(true);
          setLoading(false);
          return;
        }

        setMode("demo");
        const demo = await loadDemoBoxData();
        if (!cancelled) {
          setBox(demo.box);
          setMemories(demo.memories);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setMode("demo");
          const demo = await loadDemoBoxData();
          setBox(demo.box);
          setMemories(demo.memories);
          setLoading(false);
        }
      }
    }
    bootstrap();
    return () => {
      cancelled = true;
    };
  }, [loadSupabaseData]);

  const persistDemo = useCallback(
    async (nextBox: Box, nextMemories: Memory[]) => {
      if (mode === "demo") {
        await saveDemoBoxData(nextBox, nextMemories);
      }
    },
    [mode]
  );

  const handleUpdateCountdown = useCallback(
    async (label: string, dateIso: string | null) => {
      const nextBox: Box = {
        ...box,
        countdown_label: label,
        countdown_date: dateIso,
      };
      setBox(nextBox);
      if (mode === "demo") {
        await persistDemo(nextBox, memories);
      } else {
        const saved = await apiUpdateBox(
          { countdown_label: label, countdown_date: dateIso },
          magicAccessToken
        );
        setBox(saved);
      }
      showToast("Countdown saved");
    },
    [box, memories, mode, magicAccessToken, persistDemo, showToast]
  );

  const handleTogglePin = useCallback(
    async (memoryId: string) => {
      const nextPinnedId = box.pinned_photo_id === memoryId ? null : memoryId;
      const nextBox: Box = { ...box, pinned_photo_id: nextPinnedId };
      setBox(nextBox);
      if (mode === "demo") {
        await persistDemo(nextBox, memories);
      } else {
        const saved = await apiUpdateBox(
          { pinned_photo_id: nextPinnedId },
          magicAccessToken
        );
        setBox(saved);
      }
      showToast(nextPinnedId ? "Pinned inside the lid" : "Unpinned from lid");
    },
    [box, memories, mode, magicAccessToken, persistDemo, showToast]
  );

  const handleAddMemorySubmit = useCallback(
    async (payload: {
      kind: "photo" | "note";
      photo: CompressedPhotoResult | null;
      caption: string;
      back_note: string;
      taken_at: string | null;
    }) => {
      let imageUrl: string | null = payload.photo?.mainDataUrl ?? null;
      let thumbUrl: string | null = payload.photo?.thumbDataUrl ?? null;

      if (mode === "supabase" && payload.photo) {
        const uploaded = await apiUploadCompressedPhoto(
          payload.photo.mainBlob,
          payload.photo.thumbBlob,
          payload.photo.mimeType,
          magicAccessToken
        );
        imageUrl = uploaded.image_url;
        thumbUrl = uploaded.thumb_url;
      }

      const nowIso = new Date().toISOString();
      const compartment = payload.kind === "photo" ? "mains" : "dessert";

      if (mode === "demo") {
        const created: Memory = {
          id: `mem-${crypto.randomUUID()}`,
          box_id: box.id,
          compartment,
          image_url: imageUrl,
          thumb_url: thumbUrl,
          caption: payload.caption,
          back_note: payload.back_note,
          taken_at: payload.taken_at,
          unlock_at: null,
          is_stashed: false,
          opened_at: nowIso,
          created_at: nowIso,
        };
        const nextMemories = [created, ...memories];
        setMemories(nextMemories);
        await persistDemo(box, nextMemories);
      } else {
        const created = await apiCreateMemory(
          {
            compartment,
            image_url: imageUrl,
            thumb_url: thumbUrl,
            caption: payload.caption,
            back_note: payload.back_note,
            taken_at: payload.taken_at,
            unlock_at: null,
            is_stashed: false,
            opened_at: nowIso,
          },
          magicAccessToken
        );
        setMemories((prev) => [created, ...prev]);
      }

      showToast(
        payload.kind === "photo" ? "Photo tucked inside" : "Note tucked inside"
      );
    },
    [mode, magicAccessToken, box, memories, persistDemo, showToast]
  );

  const handleUpdateMemory = useCallback(
    async (payload: {
      id: string;
      caption: string;
      back_note: string;
      taken_at: string | null;
    }) => {
      const nextMemories = memories.map((m) =>
        m.id === payload.id
          ? {
              ...m,
              caption: payload.caption,
              back_note: payload.back_note,
              taken_at: payload.taken_at,
            }
          : m
      );
      setMemories(nextMemories);
      if (mode === "demo") {
        await persistDemo(box, nextMemories);
      } else {
        await apiUpdateMemory(payload, magicAccessToken);
      }
      showToast("Changes saved");
    },
    [memories, box, mode, magicAccessToken, persistDemo, showToast]
  );

  const handleDeleteMemory = useCallback(
    async (id: string) => {
      const nextMemories = memories.filter((m) => m.id !== id);
      const nextBox =
        box.pinned_photo_id === id ? { ...box, pinned_photo_id: null } : box;
      setMemories(nextMemories);
      setBox(nextBox);
      if (mode === "demo") {
        await persistDemo(nextBox, nextMemories);
      } else {
        await apiDeleteMemory(id, magicAccessToken);
      }
      showToast("Removed from basket");
    },
    [memories, box, mode, magicAccessToken, persistDemo, showToast]
  );

  const handleResetDemo = async () => {
    const fresh = await resetDemoBoxData();
    setBox(fresh.box);
    setMemories(fresh.memories);
    showToast("Sample memories restored");
  };

  const handleLockBox = async () => {
    setIsOpen(false);
    if (mode === "supabase") {
      await apiSignOut();
      const sb = getSupabaseBrowserClient();
      if (sb) await sb.auth.signOut().catch(() => {});
      setMagicAccessToken(undefined);
    }
    setLockedByPin(true);
  };

  const focusedMemory =
    memories.find((m) => m.id === focusedMemoryId) ?? null;
  const isNight = activePhase === "evening";

  return (
    <div
      data-lighting={activePhase}
      className="switzerland-scene relative flex min-h-dvh flex-col overflow-x-hidden"
    >
      {/* Daytime storybook Switzerland meadow */}
      <div
        aria-hidden="true"
        className={`switzerland-photo fixed inset-0 z-0 ${
          isOpen ? "scale-[1.03] blur-[3px]" : "scale-100 blur-0"
        } ${isNight ? "opacity-0" : "opacity-100"}`}
      />
      {/* Nighttime New Year's Eve storybook Switzerland meadow */}
      <div
        aria-hidden="true"
        className={`switzerland-photo-night fixed inset-0 z-0 ${
          isOpen ? "scale-[1.03] blur-[3px]" : "scale-100 blur-0"
        } ${isNight ? "opacity-100" : "opacity-0"}`}
      />
      <div
        aria-hidden="true"
        className="switzerland-atmosphere pointer-events-none fixed inset-0 z-[1]"
      />
      {/* Gentle romantic animated New Year's fireworks over the night Alps */}
      <NewYearFireworks active={isNight} dimmed={isOpen} />
      <div className="meadow-vignette fixed inset-0 z-[3]" />

      <header className="relative z-20 mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5">
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="rounded-full bg-[#24180e]/38 px-3.5 py-1.5 text-left backdrop-blur-xs transition hover:bg-[#24180e]/48"
        >
          <h1
            className="font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-[#fbf7ee] sm:text-2xl"
            style={{ textShadow: "0 1px 6px rgba(18, 12, 6, 0.45)" }}
          >
            Gab &amp; Brey&apos;s picnic basket
          </h1>
        </button>

        <div className="flex items-center gap-2">
          <AmbientLightingBadge
            activePhase={activePhase}
            override={lightingOverride}
            clockText={clockText}
            onChangeOverride={setLightingOverride}
          />

          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-xs backdrop-blur-md transition hover:opacity-95"
            style={{
              background: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--pill-ink)",
            }}
            title="Export all photos and notes"
          >
            <Download
              className={`h-3.5 w-3.5 ${
                isNight ? "text-[#f2c886]" : "text-[#8c542b]"
              }`}
            />
            <span className="hidden sm:inline">Export</span>
          </button>

          {mode === "demo" && (
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-xs backdrop-blur-md transition hover:opacity-95"
              style={{
                background: "var(--pill-bg)",
                borderColor: "var(--pill-border)",
                color: "var(--pill-ink)",
              }}
              title="Restore sample memories"
              aria-label="Restore sample memories"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleLockBox}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-xs backdrop-blur-md transition hover:opacity-95"
            style={{
              background: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--pill-ink)",
            }}
            title="Lock basket with PIN"
            aria-label="Lock basket with PIN"
          >
            <Lock className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col py-2 sm:py-4">
        <PicnicBox3D
          isOpen={isOpen}
          isNight={isNight}
          onToggleOpen={() => setIsOpen((v) => !v)}
          box={box}
          memories={memories}
          loading={loading}
          onFocusMemory={(memory) => setFocusedMemoryId(memory.id)}
          onAddPhoto={() => {
            setAddInitialKind("photo");
            setAddModalOpen(true);
          }}
          onAddNote={() => {
            setAddInitialKind("note");
            setAddModalOpen(true);
          }}
          onUpdateCountdown={handleUpdateCountdown}
        />
      </main>

      {toast && (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#281b12]/92 px-4 py-2 text-xs font-medium text-[#fbf7ee] shadow-xl backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#e6ba78]" />
            <span>{toast}</span>
          </div>
        </div>
      )}

      <FocusCardModal
        memory={focusedMemory}
        isPinned={Boolean(focusedMemory && box.pinned_photo_id === focusedMemory.id)}
        onClose={() => setFocusedMemoryId(null)}
        onTogglePin={handleTogglePin}
        onUpdateMemory={handleUpdateMemory}
        onDelete={handleDeleteMemory}
      />

      <AddMemoryModal
        open={addModalOpen}
        initialKind={addInitialKind}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddMemorySubmit}
      />

      <ExportBackupModal
        open={exportModalOpen}
        box={box}
        memories={memories}
        onClose={() => setExportModalOpen(false)}
      />

      {lockedByPin && (
        <PinGateModal
          mode={mode}
          hasExistingBox={hasExistingBox}
          onUnlocked={async (unlockedBox) => {
            setLockedByPin(false);
            if (mode === "supabase") {
              if (unlockedBox) setBox(unlockedBox);
              await loadSupabaseData(magicAccessToken);
            }
          }}
          onCancelDemo={
            mode === "demo" ? () => setLockedByPin(false) : undefined
          }
        />
      )}
    </div>
  );
}
