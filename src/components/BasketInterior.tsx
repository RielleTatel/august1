"use client";

import { Plus } from "lucide-react";
import type { Memory } from "@/types/picnic";
import { PolaroidCard } from "@/components/PolaroidCard";

interface BasketInteriorProps {
  memories: Memory[];
  pinnedPhotoId: string | null;
  loading: boolean;
  onFocusMemory: (memory: Memory) => void;
  onAddPhoto: () => void;
  onAddNote: () => void;
}

// Curated layered 3D Polaroid placement (slight natural overlap & varying depths like the photo)
const PILE_LAYOUT: {
  tilt: number;
  className: string;
  elevated?: boolean;
  zIndex: number;
}[] = [
  { tilt: -7.5, className: "sm:-translate-x-1 sm:-translate-y-2", zIndex: 12 },
  {
    tilt: -5.5,
    className: "sm:translate-y-6 sm:-mx-4 sm:scale-[1.06]",
    elevated: true,
    zIndex: 24,
  },
  { tilt: 8.5, className: "sm:translate-x-1 sm:-translate-y-1", zIndex: 14 },
  { tilt: -4.2, className: "sm:translate-x-2 sm:-translate-y-3", zIndex: 16 },
  { tilt: 2.8, className: "sm:translate-y-2 sm:-mx-2", zIndex: 15 },
  {
    tilt: 11.5,
    className: "sm:-translate-x-2 sm:-translate-y-4",
    elevated: true,
    zIndex: 20,
  },
];

function BabysBreathSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 110"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_4px_5px_rgba(32,16,6,0.28)] ${className ?? ""}`}
    >
      <g fill="none" stroke="#627345" strokeWidth="1.7" strokeLinecap="round">
        <path d="M14 96 C 32 74, 52 50, 80 22" />
        <path d="M40 66 C 34 48, 36 32, 44 18" />
        <path d="M54 50 C 68 48, 82 44, 94 36" />
        <path d="M30 76 C 20 64, 20 50, 24 40" />
      </g>
      {[
        [80, 21, 4.8],
        [72, 29, 4],
        [87, 30, 3.6],
        [44, 17, 4.4],
        [36, 25, 3.6],
        [52, 24, 3.4],
        [94, 36, 4.2],
        [84, 44, 3.4],
        [24, 39, 4],
        [32, 48, 3.3],
        [62, 37, 3.8],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r} fill="#fffdf8" />
          <circle cx={cx} cy={cy} r={r * 0.36} fill="#e5d093" />
        </g>
      ))}
    </svg>
  );
}

export function BasketInterior({
  memories,
  pinnedPhotoId,
  loading,
  onFocusMemory,
  onAddPhoto,
  onAddNote,
}: BasketInteriorProps) {
  const visibleItems = memories.filter((m) => !m.is_stashed && !m.unlock_at);

  return (
    <div
      className="relative w-full overflow-hidden rounded-[22px] sm:rounded-[26px]"
      style={
        {
          "--wall-depth": "clamp(24px, 5.2vw, 46px)",
        } as React.CSSProperties
      }
    >
      {/* ====================================================================
          FOUR PERSPECTIVE-SLOPED 3D INNER GINGHAM WALLS
          Each wall tapers inward toward the recessed floor with real overhead
          directional lighting (deep overhang shadow at top, warm light left/bottom,
          rich shadow right) so you genuinely look DOWN INTO a deep hamper.
         ==================================================================== */}

      {/* TOP SLOPED INNER WALL (deep shadow under open woven wicker lid) */}
      <div
        aria-hidden="true"
        className="hamper-wall-top gingham-beige-lining pointer-events-none absolute inset-x-0 top-0 z-0 h-[var(--wall-depth)]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(32,16,5,0.62) 0%, rgba(44,22,8,0.34) 60%, rgba(44,22,8,0.16) 100%)",
          }}
        />
      </div>

      {/* BOTTOM SLOPED INNER WALL (brighter sunlit front inner slope) */}
      <div
        aria-hidden="true"
        className="hamper-wall-bottom gingham-beige-lining pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[var(--wall-depth)]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(0deg, rgba(36,18,6,0.34) 0%, rgba(255,248,232,0.14) 46%, rgba(44,22,8,0.16) 100%)",
          }}
        />
      </div>

      {/* LEFT SLOPED INNER WALL (catches soft sunlight coming from upper-right) */}
      <div
        aria-hidden="true"
        className="hamper-wall-left gingham-beige-lining pointer-events-none absolute inset-y-0 left-0 z-0 w-[var(--wall-depth)]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(44,22,8,0.38) 0%, rgba(255,246,228,0.1) 52%, rgba(44,22,8,0.18) 100%)",
          }}
        />
      </div>

      {/* RIGHT SLOPED INNER WALL (deeper shadow wall creating strong 3D volume) */}
      <div
        aria-hidden="true"
        className="hamper-wall-right gingham-beige-lining pointer-events-none absolute inset-y-0 right-0 z-0 w-[var(--wall-depth)]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(270deg, rgba(28,14,4,0.58) 0%, rgba(44,22,8,0.32) 56%, rgba(44,22,8,0.18) 100%)",
          }}
        />
      </div>

      {/* Four converging 1-point perspective corner creases (outer rim -> deep floor) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      >
        <g stroke="#5a381d" strokeOpacity="0.34" strokeWidth="0.45">
          <line x1="0" y1="0" x2="7.5" y2="9" />
          <line x1="100" y1="0" x2="92.5" y2="9" />
          <line x1="0" y1="100" x2="7.5" y2="91" />
          <line x1="100" y1="100" x2="92.5" y2="91" />
        </g>
      </svg>

      {/* Recessed floor perimeter seam where all 4 sloped walls meet the base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[var(--wall-depth)] z-[6] rounded-[10px] ring-1 ring-[#6b4828]/35"
      />

      {/* ====================================================================
          RECESSED BASKET FLOOR (sits physically deep inside the 4 sloped walls)
         ==================================================================== */}
      <div className="gingham-beige-lining hamper-floor-shadow relative z-10 m-[var(--wall-depth)] flex min-h-[370px] flex-col justify-center overflow-visible rounded-[10px] px-3 py-6 sm:min-h-[460px] sm:px-7 sm:py-8">
        {/* Rumpled, creased red-and-cream gingham picnic cloth tucked in the basin */}
        <div
          aria-hidden="true"
          className="gingham-red-napkin pointer-events-none absolute -left-5 -top-3 h-[92%] w-[62%] -rotate-[16deg] rounded-[18px] sm:-left-6 sm:w-[55%]"
        />
        <div
          aria-hidden="true"
          className="gingham-red-napkin pointer-events-none absolute -left-2 top-8 h-[46%] w-[46%] rotate-[11deg] rounded-[14px] opacity-85"
        />

        {/* Delicate baby's breath floral sprigs nestled among the Polaroids */}
        <BabysBreathSprig className="absolute -left-3 top-[42%] z-20 h-20 w-20 -rotate-12 sm:h-24 sm:w-24" />
        <BabysBreathSprig className="absolute left-[31%] top-1 z-20 h-16 w-16 rotate-[28deg] sm:h-20 sm:w-20" />
        <BabysBreathSprig className="absolute -bottom-2 right-0 z-20 h-20 w-20 rotate-[14deg] sm:h-24 sm:w-24" />

        {/* ZERO UI chrome inside the basket — pure physical Polaroids & notes */}
        {loading ? (
          <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
            <div className="aspect-[4/5] animate-pulse rounded bg-[#fffdf8]/75" />
            <div className="aspect-[4/5] animate-pulse rounded bg-[#fffdf8]/75" />
            <div className="hidden aspect-[4/5] animate-pulse rounded bg-[#fffdf8]/75 sm:block" />
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="relative z-10 mx-auto flex max-w-[270px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#bfa788] bg-[#fffdf8]/88 px-6 py-10 text-center shadow-sm backdrop-blur-xs">
            <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[#281b12]">
              Empty basket
            </p>
            <p className="mt-1 text-xs text-[#6f5a46]">
              Place your first Polaroid photo or handwritten note onto the cloth.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={onAddPhoto}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#281b12] px-4 py-2 text-xs font-medium text-[#fbf7ee] hover:bg-[#3f2c1e]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add photo
              </button>
              <button
                type="button"
                onClick={onAddNote}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4c1a4] bg-[#fffdf8] px-4 py-2 text-xs font-medium text-[#3c2a1b] hover:bg-[#f2e8d6]"
              >
                Write note
              </button>
            </div>
          </div>
        ) : (
          <div
            className="relative z-10 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 sm:gap-5"
            style={{ transformStyle: "preserve-3d" }}
          >
            {visibleItems.map((memory, index) => {
              const slot = PILE_LAYOUT[index % PILE_LAYOUT.length];
              return (
                <div
                  key={memory.id}
                  className={`relative ${slot.className}`}
                  style={{ zIndex: slot.zIndex }}
                >
                  <PolaroidCard
                    memory={memory}
                    isPinned={pinnedPhotoId === memory.id}
                    onFocus={onFocusMemory}
                    tiltDeg={slot.tilt}
                    elevated={slot.elevated}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Overhanging rim shadow cast over the entire top/inner edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[22px] shadow-[inset_0_16px_26px_-8px_rgba(28,12,3,0.48),inset_0_-12px_18px_-8px_rgba(28,12,3,0.26),inset_12px_0_20px_-8px_rgba(28,12,3,0.28),inset_-14px_0_22px_-8px_rgba(28,12,3,0.38)] sm:rounded-[26px]"
      />
    </div>
  );
}
