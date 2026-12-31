"use client";

import { Pin } from "lucide-react";
import type { Memory } from "@/types/picnic";

interface PolaroidCardProps {
  memory: Memory;
  isPinned: boolean;
  onFocus: (memory: Memory) => void;
  tiltDeg?: number;
  elevated?: boolean;
}

function getDeterministicTilt(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  const tilts = [-6.8, 5.2, -3.5, 7.2, -4.6, 3.8, -2.8, 5.8];
  return tilts[hash % tilts.length];
}

export function formatStampDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const parsed = new Date(
    dateStr.length === 10 ? `${dateStr}T12:00:00` : dateStr
  );
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function PolaroidCard({
  memory,
  isPinned,
  onFocus,
  tiltDeg,
  elevated = false,
}: PolaroidCardProps) {
  const tilt = tiltDeg ?? getDeterministicTilt(memory.id);
  const hasPhoto = Boolean(memory.thumb_url || memory.image_url);

  return (
    <button
      type="button"
      onClick={() => onFocus(memory)}
      className="polaroid-3d-item group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3c6222]"
      style={{
        transform: `rotate(${tilt}deg) translateZ(${elevated ? 16 : 2}px)`,
      }}
      aria-label={`Open ${memory.caption || "memory"}`}
      title={memory.caption || "Tap to lift and flip"}
    >
      {/* Minimalist physical instant Polaroid print (clean white border, deep contact shadow) */}
      <div
        className={`relative flex flex-col rounded-[2px] bg-[#f7f4ec] p-2 pb-8 transition duration-300 group-hover:-translate-y-2 group-hover:scale-[1.04] sm:p-2.5 sm:pb-11 ${
          elevated
            ? "shadow-[0_22px_38px_rgba(32,16,6,0.42),0_6px_12px_rgba(32,16,6,0.24)]"
            : "shadow-[0_12px_22px_rgba(32,16,6,0.34),0_3px_6px_rgba(32,16,6,0.2)]"
        } group-hover:shadow-[0_28px_48px_rgba(24,12,4,0.48),0_8px_16px_rgba(24,12,4,0.26)]`}
        style={{
          backgroundImage:
            "linear-gradient(155deg, #fcfaf4 0%, #f5f0e6 60%, #ece5d8 100%)",
        }}
      >
        {isPinned && (
          <span
            className="pointer-events-none absolute -right-1.5 -top-1.5 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#e7bd84] to-[#9b5e30] text-[#fffaf2] shadow-sm"
            title="Pinned inside lid"
          >
            <Pin className="h-2.5 w-2.5" />
          </span>
        )}

        {hasPhoto ? (
          <div className="relative aspect-square w-full overflow-hidden rounded-[1px] bg-[#e3d8c6] shadow-[inset_0_1px_4px_rgba(36,20,8,0.22)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={memory.thumb_url || memory.image_url || ""}
              alt={memory.caption || "Picnic Polaroid"}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            {/* Subtle overhead natural sunlight gradient across photo gloss */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fff5de]/12 via-transparent to-[#281508]/18" />
          </div>
        ) : (
          /* Minimalist handwritten cotton note card tucked among the Polaroids */
          <div className="ruled-note-paper flex aspect-square w-full flex-col justify-between border border-[#e6d9c4] p-3 shadow-[inset_0_1px_3px_rgba(44,28,12,0.08)] sm:p-4">
            <span className="font-[family-name:var(--font-display)] text-xl leading-none text-[#b89262]/70">
              “
            </span>
            <p className="my-auto line-clamp-4 font-[family-name:var(--font-hand)] text-[18px] leading-[1.32] text-[#2d1f14] sm:text-[21px]">
              {memory.caption || memory.back_note || "A little note"}
            </p>
            <span className="self-end font-[family-name:var(--font-display)] text-[10px] italic text-[#8a725a]">
              Note
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
