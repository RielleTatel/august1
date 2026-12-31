"use client";

import { useState } from "react";
import { X, Download, FileJson, Archive, Loader2, CheckCircle2 } from "lucide-react";
import {
  exportMemoriesAsJson,
  exportMemoriesAsZip,
  type ZipExportProgress,
} from "@/lib/exportBackup";
import type { Box, Memory } from "@/types/picnic";

interface ExportBackupModalProps {
  open: boolean;
  box: Box;
  memories: Memory[];
  onClose: () => void;
}

export function ExportBackupModal({
  open,
  box,
  memories,
  onClose,
}: ExportBackupModalProps) {
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<ZipExportProgress | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  if (!open) return null;

  const visible = memories.filter((m) => !m.is_stashed && !m.unlock_at);
  const photoCount = visible.filter((m) => Boolean(m.image_url)).length;
  const noteCount = visible.filter((m) => !m.image_url).length;

  const handleExportZip = async () => {
    setBusy(true);
    setDoneMessage(null);
    try {
      const result = await exportMemoriesAsZip(box, visible, (p) =>
        setProgress(p)
      );
      setDoneMessage(
        `Saved ZIP bundle with ${result.photoCount} ${
          result.photoCount === 1 ? "photo" : "photos"
        } and full notes.`
      );
    } finally {
      setBusy(false);
      setProgress(null);
    }
  };

  const handleExportJson = () => {
    exportMemoriesAsJson(box, visible);
    setDoneMessage("Saved JSON backup.");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export your picnic basket"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14200f]/68 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] rounded-3xl border border-[#d6c4aa] bg-[#fbf7ee] p-5 text-[#281b12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#281b12]">
              Export your basket
            </h2>
            <p className="mt-0.5 text-xs text-[#735e4a]">
              Download an offline copy of your photos and handwritten notes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efe4d2] text-[#4a3625] hover:bg-[#e5d5bc]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-[#e3d4bc] bg-[#f4ecdd] p-3 text-center">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[#281b12]">
              {photoCount}
            </p>
            <p className="text-xs text-[#735e4a]">Photos</p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[#281b12]">
              {noteCount}
            </p>
            <p className="text-xs text-[#735e4a]">Notes</p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={handleExportZip}
            disabled={busy}
            className="flex w-full items-center justify-between rounded-2xl bg-[#281b12] px-4 py-3.5 text-left text-[#fbf7ee] transition hover:bg-[#3f2c1e] disabled:opacity-60"
          >
            <div className="flex items-center gap-3">
              {busy ? (
                <Loader2 className="h-5 w-5 animate-spin text-[#e5be82]" />
              ) : (
                <Archive className="h-5 w-5 text-[#e5be82]" />
              )}
              <div>
                <p className="text-sm font-semibold">
                  {busy && progress ? progress.label : "Download ZIP bundle"}
                </p>
                <p className="text-xs text-[#d6c4ae]">
                  All photos and notes in one archive
                </p>
              </div>
            </div>
            <Download className="h-4 w-4 shrink-0 opacity-85" />
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            disabled={busy}
            className="flex w-full items-center justify-between rounded-2xl border border-[#d6c4aa] bg-[#fffdf8] px-4 py-3 text-left text-[#281b12] transition hover:bg-[#f4ecdd]"
          >
            <div className="flex items-center gap-3">
              <FileJson className="h-5 w-5 text-[#8a522a]" />
              <div>
                <p className="text-sm font-medium">Download JSON only</p>
                <p className="text-xs text-[#735e4a]">
                  Captions, dates, notes, and photo links
                </p>
              </div>
            </div>
            <Download className="h-4 w-4 shrink-0 text-[#7c644d]" />
          </button>
        </div>

        {doneMessage && (
          <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[#3c6222]/12 px-3 py-2 text-xs font-medium text-[#2f4f1a]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{doneMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
