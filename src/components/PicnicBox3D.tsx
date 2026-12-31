"use client";

import { useState } from "react";
import { ChevronDown, ImagePlus, StickyNote } from "lucide-react";
import type { Box, Memory } from "@/types/picnic";
import { LidPins } from "@/components/LidPins";
import { BasketInterior } from "@/components/BasketInterior";
import { ClosedSwissBasket } from "@/components/ClosedSwissBasket";

interface PicnicBox3DProps {
  isOpen: boolean;
  isNight?: boolean;
  onToggleOpen: () => void;
  box: Box;
  memories: Memory[];
  loading: boolean;
  onFocusMemory: (memory: Memory) => void;
  onAddPhoto: () => void;
  onAddNote: () => void;
  onUpdateCountdown: (label: string, dateIso: string | null) => Promise<void>;
}

function LeatherBuckle({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`leather-buckle-strap pointer-events-none relative flex h-14 w-8 flex-col items-center justify-center rounded-md sm:h-16 sm:w-9 ${
        position === "top" ? "rounded-b-xl" : "rounded-t-xl"
      }`}
    >
      <div className="absolute inset-y-1.5 left-1 border-l border-dashed border-[#d9b38c]/35" />
      <div className="absolute inset-y-1.5 right-1 border-r border-dashed border-[#d9b38c]/35" />
      <div className="brass-buckle-ring relative flex h-5 w-6 items-center justify-center rounded-[4px] sm:h-5.5 sm:w-7">
        <span className="h-3.5 w-[2px] rounded-full bg-[#e3ba72]" />
      </div>
      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#241005]/85" />
    </div>
  );
}

export function PicnicBox3D({
  isOpen,
  isNight = false,
  onToggleOpen,
  box,
  memories,
  loading,
  onFocusMemory,
  onAddPhoto,
  onAddNote,
  onUpdateCountdown,
}: PicnicBox3DProps) {
  const [hoverTilt, setHoverTilt] = useState({ x: 0, y: 0 });

  const visibleMemories = memories.filter((m) => !m.is_stashed && !m.unlock_at);
  const pinnedMemory =
    visibleMemories.find((m) => m.id === box.pinned_photo_id) ?? null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isOpen || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverTilt({ x: -ny * 3, y: nx * 3 });
  };

  const handlePointerLeave = () => {
    setHoverTilt({ x: 0, y: 0 });
  };

  const summaryText =
    visibleMemories.length === 0
      ? "Empty basket"
      : `${visibleMemories.length} ${
          visibleMemories.length === 1 ? "memory" : "memories"
        }`;

  // CLOSED STATE: Front-3/4 sculpted Swiss wicker hamper resting directly on the red gingham blanket
  if (!isOpen) {
    return (
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-end px-4 pb-6 pt-12 sm:items-start sm:pl-14 sm:pb-10 lg:pl-20">
        <ClosedSwissBasket
          onOpen={onToggleOpen}
          summaryText={summaryText}
          isNight={isNight}
        />
      </div>
    );
  }

  // OPEN STATE: True overhead 3D hollow wicker hamper with sloped gingham walls & overlapping Polaroids
  return (
    <div className="basket-stage mx-auto w-full max-w-[820px] px-3 pb-10 pt-2 sm:px-5">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto max-w-[700px] transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${2 + hoverTilt.x}deg) rotateY(${hoverTilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* OPEN WOVEN WICKER LID WITH LID PINS */}
        <div className="relative z-30">
          <div className="wicker-hamper-shell rounded-t-[34px] rounded-b-[14px] p-[13px] sm:rounded-t-[40px] sm:p-[16px]">
            <div className="gingham-beige-lining hamper-floor-shadow flex min-h-[228px] w-full flex-col justify-between overflow-hidden rounded-t-[22px] rounded-b-[8px] border-2 border-[#a87240]/60 px-3.5 py-2.5 sm:min-h-[248px] sm:rounded-t-[26px] sm:px-5 sm:py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#fffdf8]/90 px-3 py-0.5 font-[family-name:var(--font-display)] text-sm italic text-[#5b432e] shadow-xs">
                  Pinned inside the lid
                </span>
                <button
                  type="button"
                  onClick={onToggleOpen}
                  className="inline-flex items-center gap-1 rounded-full border border-[#d4c1a4] bg-[#fffdf8]/95 px-3 py-1 text-xs font-medium text-[#3b281a] shadow-xs transition hover:bg-[#f2e8d7]"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                  Close basket
                </button>
              </div>

              <div className="my-auto py-1">
                <LidPins
                  box={box}
                  pinnedMemory={pinnedMemory}
                  onInspectPinned={onFocusMemory}
                  onUpdateCountdown={onUpdateCountdown}
                />
              </div>

              <div className="h-0.5" />
            </div>
          </div>
        </div>

        {/* LEATHER & BRASS HINGE STRAPS */}
        <div
          aria-hidden="true"
          className="relative z-40 -my-5 mx-auto flex w-full items-center justify-between px-10 sm:px-16"
        >
          <LeatherBuckle position="top" />
          <LeatherBuckle position="top" />
        </div>

        {/* DEEP 3D HOLLOW WOVEN HAMPER BASIN */}
        <div
          className="wicker-hamper-shell relative z-10 overflow-visible rounded-[36px] p-[16px] sm:rounded-[44px] sm:p-[22px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="relative overflow-hidden rounded-[22px] border-[3px] border-[#b47843]/80 shadow-[inset_0_4px_12px_rgba(36,16,5,0.55),0_1px_2px_rgba(255,232,194,0.45)] sm:rounded-[26px]">
            <BasketInterior
              memories={memories}
              pinnedPhotoId={box.pinned_photo_id}
              loading={loading}
              onFocusMemory={onFocusMemory}
              onAddPhoto={onAddPhoto}
              onAddNote={onAddNote}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 inset-x-0 z-40 flex items-center justify-between px-10 sm:px-16"
          >
            <LeatherBuckle position="bottom" />
            <LeatherBuckle position="bottom" />
          </div>
        </div>

        {/* QUIET EXTERNAL CONTROLS BELOW THE OPEN BASKET */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 px-2">
          <span
            className="mr-1 font-[family-name:var(--font-display)] text-sm font-medium text-[#fbf7ee]"
            style={{ textShadow: "0 1px 8px rgba(16, 14, 8, 0.72)" }}
          >
            {summaryText}
          </span>
          <button
            type="button"
            onClick={onAddPhoto}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf7ee] px-4 py-2 text-xs font-semibold text-[#281b12] shadow-md transition hover:bg-[#f2e8d6]"
          >
            <ImagePlus className="h-3.5 w-3.5 text-[#3c6222]" />
            Add photo
          </button>
          <button
            type="button"
            onClick={onAddNote}
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-sm backdrop-blur-md transition hover:opacity-95"
            style={{
              background: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--pill-ink)",
            }}
          >
            <StickyNote className="h-3.5 w-3.5 text-[#9b5c34]" />
            Add note
          </button>
        </div>
      </div>
    </div>
  );
}
