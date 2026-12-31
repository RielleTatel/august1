"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  RotateCw,
  Pin,
  PinOff,
  Trash2,
  Pencil,
  Check,
  Hand,
} from "lucide-react";
import type { Memory } from "@/types/picnic";
import { formatStampDate } from "@/components/PolaroidCard";

interface FocusCardModalProps {
  memory: Memory | null;
  isPinned: boolean;
  onClose: () => void;
  onTogglePin: (memoryId: string) => Promise<void>;
  onUpdateMemory: (payload: {
    id: string;
    caption: string;
    back_note: string;
    taken_at: string | null;
  }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function FocusCardModal({
  memory,
  isPinned,
  onClose,
  onTogglePin,
  onUpdateMemory,
  onDelete,
}: FocusCardModalProps) {
  const [flipped, setFlipped] = useState(false);
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState("");
  const [backNote, setBackNote] = useState("");
  const [takenAt, setTakenAt] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(
    null
  );

  useEffect(() => {
    if (!memory) return;
    setFlipped(false);
    setEditing(false);
    setConfirmDelete(false);
    setCaption(memory.caption);
    setBackNote(memory.back_note);
    setTakenAt(memory.taken_at ? memory.taken_at.slice(0, 10) : "");
    setDragOffset({ x: 0, y: 0 });
  }, [memory]);

  useEffect(() => {
    if (!memory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [memory, onClose]);

  if (!memory) return null;

  const hasPhoto = Boolean(memory.image_url || memory.thumb_url);
  const dateStamp = formatStampDate(memory.taken_at);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (editing) return;
    if ((e.target as HTMLElement).closest("button, input, textarea")) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 8) {
      dragStartRef.current.moved = true;
    }
    setDragOffset({
      x: Math.max(-44, Math.min(44, dx * 0.35)),
      y: Math.max(-34, Math.min(34, dy * 0.35)),
    });
  };

  const handlePointerUp = () => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setDragOffset({ x: 0, y: 0 });
    if (start && !start.moved) {
      setFlipped((v) => !v);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onUpdateMemory({
        id: memory.id,
        caption: caption.trim(),
        back_note: backNote.trim(),
        taken_at: takenAt || null,
      });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={memory.caption || "Memory card"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14200f]/72 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[390px] flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-xs text-[#fbf7ee]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#241a12]/80 px-3 py-1 backdrop-blur-md">
            <Hand className="h-3.5 w-3.5 text-[#e6ba78]" />
            Drag to tilt, tap to flip
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#241a12]/85 text-[#fbf7ee] transition hover:bg-[#3a2a1d]"
            aria-label="Close card view"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="polaroid-scene w-full touch-none select-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotateX(${
              -dragOffset.y * 0.25
            }deg) rotateY(${dragOffset.x * 0.3}deg)`,
            transition: dragStartRef.current
              ? "none"
              : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div
            className="polaroid-flipper w-full cursor-grab active:cursor-grabbing"
            data-flipped={flipped ? "true" : "false"}
          >
            {/* FRONT */}
            <div className="polaroid-face flex flex-col rounded-[5px] bg-[#fdfbf6] p-3.5 pb-6 shadow-[0_26px_60px_rgba(0,0,0,0.45)] ring-1 ring-[#dfd3bf]">
              {hasPhoto ? (
                <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#ebe2d2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={memory.image_url || memory.thumb_url || ""}
                    alt={memory.caption || "Picnic photo"}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="ruled-note-paper flex aspect-square w-full flex-col justify-between rounded-[3px] border border-[#e7dac4] p-6">
                  <span className="font-[family-name:var(--font-display)] text-3xl leading-none text-[#c69d6d]/70">
                    “
                  </span>
                  <p className="font-[family-name:var(--font-hand)] text-[28px] leading-[1.35] text-[#281b12]">
                    {memory.caption || memory.back_note || "A little note"}
                  </p>
                  <p className="text-xs text-[#8d745a]">
                    Tap anywhere to flip
                  </p>
                </div>
              )}

              <div className="mt-3.5 flex items-end justify-between gap-3 px-0.5">
                <div className="min-w-0 flex-1">
                  {hasPhoto && memory.caption && (
                    <p className="font-[family-name:var(--font-hand)] text-[20px] leading-snug text-[#281b12]">
                      {memory.caption}
                    </p>
                  )}
                  {dateStamp && (
                    <p className="mt-0.5 font-[family-name:var(--font-display)] text-xs italic text-[#7c644d]">
                      {dateStamp}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f3eadb] px-2.5 py-1.5 text-xs font-medium text-[#4a3625] transition hover:bg-[#e8d9c0]"
                >
                  <RotateCw className="h-3 w-3" />
                  Note
                </button>
              </div>
            </div>

            {/* BACK */}
            <div className="polaroid-face polaroid-back ruled-note-paper absolute inset-0 flex flex-col justify-between rounded-[5px] border border-[#d6c4aa] p-5 shadow-[0_26px_60px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-dashed border-[#d7c4a8] pb-2.5">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-medium text-[#4a3625]">
                    Back note
                  </p>
                  {dateStamp && (
                    <p className="font-[family-name:var(--font-display)] text-xs italic text-[#846c54]">
                      {dateStamp}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {!editing && (
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#d6c4aa] bg-[#fffdf8] px-2.5 py-1 text-xs font-medium text-[#4a3625] hover:bg-[#f2e7d5]"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      setFlipped(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#efe3cf] px-2.5 py-1 text-xs font-medium text-[#3e2c1d] hover:bg-[#e4d3b7]"
                  >
                    <RotateCw className="h-3 w-3" />
                    Front
                  </button>
                </div>
              </div>

              {editing ? (
                <form
                  onSubmit={handleSaveEdit}
                  className="my-2 flex flex-1 flex-col gap-2.5 overflow-y-auto"
                >
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="text-xs font-medium text-[#6f5944]">
                        Caption
                      </label>
                      <input
                        type="text"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        maxLength={120}
                        className="mt-1 w-full rounded-lg border border-[#d6c5ab] bg-[#fffdf8] px-2.5 py-1.5 text-xs text-[#281b12] outline-none focus:border-[#4d7b2c]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#6f5944]">
                        Date
                      </label>
                      <input
                        type="date"
                        value={takenAt}
                        onChange={(e) => setTakenAt(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#d6c5ab] bg-[#fffdf8] px-2 py-1.5 text-xs text-[#281b12] outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <label className="text-xs font-medium text-[#6f5944]">
                      Back note
                    </label>
                    <textarea
                      value={backNote}
                      onChange={(e) => setBackNote(e.target.value)}
                      rows={5}
                      maxLength={500}
                      className="mt-1 flex-1 resize-none rounded-lg border border-[#d6c5ab] bg-[#fffdf8] p-2.5 text-xs text-[#281b12] outline-none focus:border-[#4d7b2c]"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="rounded-full px-3 py-1.5 text-xs text-[#735d48] hover:bg-[#efe3cf]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1 rounded-full bg-[#3c6222] px-3.5 py-1.5 text-xs font-medium text-[#fbf7ee] hover:bg-[#2f4f1a] disabled:opacity-50"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="my-4 flex flex-1 flex-col justify-center overflow-y-auto">
                  <p className="whitespace-pre-line font-[family-name:var(--font-hand)] text-[22px] leading-[1.45] text-[#2c1e14]">
                    {memory.back_note ||
                      "No note written on the back yet. Tap Edit to add one."}
                  </p>
                </div>
              )}

              {!editing && (
                <p className="border-t border-dashed border-[#d7c4a8] pt-2.5 text-right text-xs text-[#846c54]">
                  Tap card to flip back
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onTogglePin(memory.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium shadow-md transition ${
              isPinned
                ? "bg-[#e3ba7e] text-[#281b12] hover:bg-[#d8ab69]"
                : "bg-[#fbf7ee] text-[#281b12] hover:bg-[#efe4d1]"
            }`}
          >
            {isPinned ? (
              <>
                <PinOff className="h-3.5 w-3.5" />
                Unpin from lid
              </>
            ) : (
              <>
                <Pin className="h-3.5 w-3.5 text-[#9b5c34]" />
                Pin inside lid
              </>
            )}
          </button>

          {confirmDelete ? (
            <button
              type="button"
              onClick={async () => {
                await onDelete(memory.id);
                onClose();
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#b23b2a] px-3.5 py-2 text-xs font-semibold text-[#fffaf5] shadow-md hover:bg-[#962f20]"
            >
              Confirm delete
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1 rounded-full bg-[#241a12]/88 px-3 py-2 text-xs font-medium text-[#f2ded2] shadow-md transition hover:bg-[#b23b2a]"
              aria-label="Delete memory"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
