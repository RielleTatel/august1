"use client";

import { useEffect, useRef, useState } from "react";
import { X, ImagePlus, StickyNote, Loader2, Check } from "lucide-react";
import {
  compressPhotoClientSide,
  formatBytes,
  type CompressedPhotoResult,
} from "@/lib/imageCompression";

interface AddMemoryModalProps {
  open: boolean;
  initialKind: "photo" | "note";
  onClose: () => void;
  onSubmit: (payload: {
    kind: "photo" | "note";
    photo: CompressedPhotoResult | null;
    caption: string;
    back_note: string;
    taken_at: string | null;
  }) => Promise<void>;
}

export function AddMemoryModal({
  open,
  initialKind,
  onClose,
  onSubmit,
}: AddMemoryModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<"photo" | "note">(initialKind);
  const [photo, setPhoto] = useState<CompressedPhotoResult | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [caption, setCaption] = useState("");
  const [backNote, setBackNote] = useState("");
  const [takenAt, setTakenAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setKind(initialKind);
    setPhoto(null);
    setCaption("");
    setBackNote("");
    setTakenAt(new Date().toISOString().slice(0, 10));
    setError(null);
  }, [open, initialKind]);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    setCompressing(true);
    try {
      const result = await compressPhotoClientSide(file);
      setPhoto(result);
    } catch {
      setError("Could not read that image. Try a JPG, PNG, or WebP photo.");
    } finally {
      setCompressing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (kind === "photo" && !photo) {
      setError("Choose a photo to tuck into the basket, or switch to Note.");
      return;
    }
    if (kind === "note" && !caption.trim() && !backNote.trim()) {
      setError("Write a short note first.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        kind,
        photo: kind === "photo" ? photo : null,
        caption: caption.trim(),
        back_note: backNote.trim(),
        taken_at: takenAt || null,
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save this memory."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={kind === "photo" ? "Add a photo" : "Add a note"}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#14200f]/68 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-t-3xl border border-[#d6c4aa] bg-[#fbf7ee] p-5 text-[#281b12] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#281b12]">
            {kind === "photo" ? "Tuck in a photo" : "Write a note"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efe4d2] text-[#4a3625] hover:bg-[#e5d5bc]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Minimal Photo / Note switcher */}
        <div className="mt-3.5 grid grid-cols-2 rounded-full border border-[#dfd0ba] bg-[#f4ebdc] p-1 text-xs">
          <button
            type="button"
            onClick={() => {
              setKind("photo");
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 font-medium transition ${
              kind === "photo"
                ? "bg-[#281b12] text-[#fbf7ee]"
                : "text-[#6c5743]"
            }`}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            Photo
          </button>
          <button
            type="button"
            onClick={() => {
              setKind("note");
              setError(null);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 font-medium transition ${
              kind === "note"
                ? "bg-[#281b12] text-[#fbf7ee]"
                : "text-[#6c5743]"
            }`}
          >
            <StickyNote className="h-3.5 w-3.5" />
            Note
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {kind === "photo" && (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              {photo ? (
                <div className="flex items-center gap-3 rounded-2xl border border-[#d6c5ab] bg-[#fffdf8] p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.thumbDataUrl}
                    alt="Compressed preview"
                    className="h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-[#d6c4aa]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#281b12]">
                      Ready ({photo.width} × {photo.height})
                    </p>
                    <p className="mt-0.5 text-xs text-[#3c6222]">
                      {formatBytes(photo.originalBytes)} to{" "}
                      {formatBytes(photo.compressedBytes)}
                    </p>
                    <div className="mt-1.5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-medium text-[#3c6222] hover:underline"
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhoto(null)}
                        className="text-xs text-[#7c644d] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={compressing}
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-dashed border-[#c9b495] bg-[#f6eee0] px-4 py-7 text-sm text-[#4a3625] transition hover:border-[#3c6222] hover:bg-[#f0e5d1]"
                >
                  {compressing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#3c6222]" />
                      <span>Compressing photo…</span>
                    </>
                  ) : (
                    <>
                      <ImagePlus className="h-4.5 w-4.5 text-[#8a522a]" />
                      <span>Choose a photo</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-[#6f5944]">
                {kind === "photo" ? "Caption (optional)" : "Short title"}
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                maxLength={110}
                placeholder={
                  kind === "photo"
                    ? "Afternoon by the water"
                    : "A little note for later"
                }
                className="mt-1 w-full rounded-xl border border-[#d8c7ae] bg-[#fffdf8] px-3 py-2 text-sm text-[#281b12] outline-none focus:border-[#4d7b2c]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#6f5944]">Date</label>
              <input
                type="date"
                value={takenAt}
                onChange={(e) => setTakenAt(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d8c7ae] bg-[#fffdf8] px-2.5 py-2 text-xs text-[#281b12] outline-none focus:border-[#4d7b2c]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#6f5944]">
              {kind === "photo" ? "Back-of-photo note (optional)" : "Note"}
            </label>
            <textarea
              value={backNote}
              onChange={(e) => setBackNote(e.target.value)}
              rows={kind === "note" ? 4 : 3}
              maxLength={500}
              placeholder={
                kind === "photo"
                  ? "Revealed when you flip the Polaroid over"
                  : "Write something warm to leave inside the basket"
              }
              className="mt-1 w-full resize-none rounded-xl border border-[#d8c7ae] bg-[#fffdf8] px-3 py-2 text-sm text-[#281b12] outline-none focus:border-[#4d7b2c]"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#b23b2a]/10 px-3 py-2 text-xs font-medium text-[#9e3121]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-medium text-[#735d48] hover:bg-[#efe4d2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || compressing}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#281b12] px-5 py-2.5 text-xs font-semibold text-[#fbf7ee] transition hover:bg-[#3f2c1e] disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Check className="h-3.5 w-3.5" />
              )}
              {kind === "photo" ? "Add photo" : "Add note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
