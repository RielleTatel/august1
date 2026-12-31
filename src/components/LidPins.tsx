"use client";

import { useState } from "react";
import { CalendarHeart, Pin, Pencil, Check, X } from "lucide-react";
import type { Box, Memory } from "@/types/picnic";

interface LidPinsProps {
  box: Box;
  pinnedMemory: Memory | null;
  onInspectPinned: (memory: Memory) => void;
  onUpdateCountdown: (label: string, dateIso: string | null) => Promise<void>;
}

function getCountdownStatus(dateIso: string | null): {
  headline: string;
  subline: string;
} {
  if (!dateIso) {
    return { headline: "Pick a date", subline: "Tap to set" };
  }
  const target = new Date(dateIso);
  if (Number.isNaN(target.getTime())) {
    return { headline: "Pick a date", subline: "Tap to set" };
  }

  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startTarget = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  ).getTime();
  const diffDays = Math.round((startTarget - startToday) / (24 * 60 * 60 * 1000));

  const formattedDate = target.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  if (diffDays > 1) {
    return { headline: `${diffDays} days`, subline: formattedDate };
  }
  if (diffDays === 1) {
    return { headline: "Tomorrow", subline: formattedDate };
  }
  if (diffDays === 0) {
    return { headline: "Today", subline: formattedDate };
  }
  return {
    headline: `${Math.abs(diffDays)} days ago`,
    subline: formattedDate,
  };
}

export function LidPins({
  box,
  pinnedMemory,
  onInspectPinned,
  onUpdateCountdown,
}: LidPinsProps) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(box.countdown_label || "Next picnic date");
  const [dateInput, setDateInput] = useState(
    box.countdown_date ? box.countdown_date.slice(0, 10) : ""
  );
  const [saving, setSaving] = useState(false);

  const countdown = getCountdownStatus(box.countdown_date);

  const startEditing = () => {
    setLabel(box.countdown_label || "Next picnic date");
    setDateInput(box.countdown_date ? box.countdown_date.slice(0, 10) : "");
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const iso = dateInput ? new Date(`${dateInput}T12:00:00`).toISOString() : null;
      await onUpdateCountdown(label.trim() || "Next picnic date", iso);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex items-center justify-center gap-3 px-1.5 py-2 sm:gap-7 sm:px-3">
      {/* Pin 1: Favorite photo held under washi tape */}
      <div className="relative shrink-0">
        <div
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-2 left-1/2 z-10 h-3.5 w-12 -translate-x-1/2 -rotate-2 rounded-[2px] sm:h-4 sm:w-14"
        />
        {pinnedMemory ? (
          <button
            type="button"
            onClick={() => onInspectPinned(pinnedMemory)}
            className="group relative flex w-[124px] -rotate-2 flex-col rounded-[4px] bg-[#fffdf8] p-1.5 pb-2 text-left shadow-[0_6px_14px_rgba(48,30,14,0.16)] ring-1 ring-[#d6c7b0]/75 transition duration-200 hover:rotate-0 hover:scale-[1.03] sm:w-[152px] sm:pb-2.5"
            title="Pinned favorite — tap to inspect and flip"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#ebe2d2]">
              {pinnedMemory.thumb_url || pinnedMemory.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pinnedMemory.thumb_url || pinnedMemory.image_url || ""}
                  alt={pinnedMemory.caption || "Pinned favorite photo"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="ruled-note-paper flex h-full w-full items-center justify-center p-2 text-center font-[family-name:var(--font-hand)] text-xs text-[#4b3a2b]">
                  {pinnedMemory.caption}
                </div>
              )}
            </div>
            <p className="mt-1 truncate font-[family-name:var(--font-display)] text-[11px] font-medium text-[#281b12] sm:mt-1.5 sm:text-xs">
              {pinnedMemory.caption || "Pinned memory"}
            </p>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#7c6148]">
              <Pin className="h-2.5 w-2.5 text-[#9a5e32]" />
              Pinned
            </span>
          </button>
        ) : (
          <div className="flex h-[112px] w-[124px] -rotate-2 flex-col items-center justify-center rounded-[4px] border border-dashed border-[#bfa98c] bg-[#fffdf8]/75 p-2 text-center sm:h-[122px] sm:w-[152px]">
            <Pin className="h-4 w-4 text-[#9a7b5a]" />
            <p className="mt-1 text-[11px] font-medium text-[#5c4734]">
              No photo pinned
            </p>
            <p className="text-[10px] text-[#846c54]">
              Open any card to pin it here
            </p>
          </div>
        )}
      </div>

      {/* Pin 2: Next date countdown ticket pinned with a wooden/brass tack */}
      <div className="relative min-w-0 flex-1 max-w-[186px] sm:max-w-[210px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#e7bd84] to-[#9b5e30] shadow-xs ring-2 ring-[#fff9ee]/80"
        />

        {editing ? (
          <form
            onSubmit={handleSave}
            className="w-full rounded-lg border border-[#cdb898] bg-[#fffdf7] p-2 shadow-md sm:p-2.5"
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-[#755b43]">
              <span>Next date</span>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded p-0.5 text-[#755b43] hover:bg-[#f0e6d6]"
                aria-label="Cancel countdown edit"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={48}
              placeholder="Autumn train to Hakone"
              className="mt-1 w-full rounded-md border border-[#d9cab4] bg-[#faf4e8] px-2 py-1 text-[11px] text-[#281b12] outline-none focus:border-[#4d7b2c]"
            />
            <div className="mt-1.5 flex items-center gap-1">
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="min-w-0 flex-1 rounded-md border border-[#d9cab4] bg-[#faf4e8] px-1.5 py-1 text-[10.5px] text-[#281b12] outline-none focus:border-[#4d7b2c]"
              />
              <button
                type="submit"
                disabled={saving}
                className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-[#3c6222] px-2.5 py-1 text-[11px] font-medium text-[#fbf7ee] transition hover:bg-[#2f4f1a] disabled:opacity-50"
              >
                <Check className="h-3 w-3" />
                Save
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className="group relative flex w-full rotate-2 flex-col rounded-md border border-[#d5c1a3] bg-[#fffdf7] px-3 py-2 text-left shadow-[0_6px_14px_rgba(48,30,14,0.13)] transition duration-200 hover:rotate-0 hover:scale-[1.03] sm:px-3.5 sm:py-2.5"
            title="Tap to edit next date countdown"
          >
            <span
              aria-hidden="true"
              className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--linen-surface)] shadow-inner"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--linen-surface)] shadow-inner"
            />

            <div className="flex items-center justify-between gap-1 text-[11px] font-medium text-[#7e5e3f]">
              <span className="inline-flex items-center gap-1">
                <CalendarHeart className="h-3 w-3 shrink-0 text-[#9c5c34]" />
                Countdown
              </span>
              <Pencil className="h-2.5 w-2.5 shrink-0 opacity-45 transition group-hover:opacity-100" />
            </div>

            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-[family-name:var(--font-display)] text-lg font-medium leading-none text-[#281b12] sm:text-xl">
                {countdown.headline}
              </span>
              <span className="text-[11px] text-[#7c644c]">{countdown.subline}</span>
            </div>

            <p className="mt-1 truncate border-t border-dashed border-[#dac7ab] pt-1 font-[family-name:var(--font-hand)] text-[15px] leading-tight text-[#4d3826] sm:text-[16px]">
              {box.countdown_label || "Next picnic date"}
            </p>
          </button>
        )}
      </div>
    </div>
  );
}
