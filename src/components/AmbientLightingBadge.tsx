"use client";

import { useState, useRef, useEffect } from "react";
import { Sun, Sunrise, Sunset, Sparkles, Clock } from "lucide-react";
import { LIGHTING_PROFILES } from "@/lib/lighting";
import type { LightingOverride, LightingPhase } from "@/types/picnic";

interface AmbientLightingBadgeProps {
  activePhase: LightingPhase;
  override: LightingOverride;
  clockText: string;
  onChangeOverride: (next: LightingOverride) => void;
}

const PHASE_ICON: Record<LightingPhase, typeof Sun> = {
  morning: Sunrise,
  afternoon: Sun,
  golden: Sunset,
  evening: Sparkles,
};

const OPTIONS: { value: LightingOverride; label: string }[] = [
  { value: "auto", label: "Match local time" },
  { value: "morning", label: "Alpine morning" },
  { value: "afternoon", label: "Sunlit afternoon" },
  { value: "golden", label: "Alpenglow" },
  { value: "evening", label: "New Year's night" },
];

export function AmbientLightingBadge({
  activePhase,
  override,
  clockText,
  onChangeOverride,
}: AmbientLightingBadgeProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const Icon = PHASE_ICON[activePhase];
  const profile = LIGHTING_PROFILES[activePhase];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium shadow-xs backdrop-blur-md transition hover:opacity-95"
        style={{
          background: "var(--pill-bg)",
          borderColor: "var(--pill-border)",
          color: "var(--pill-ink)",
        }}
        title="Lawn lighting shifts with your local clock. Tap to preview."
      >
        <Icon
          className={`h-3.5 w-3.5 shrink-0 ${
            activePhase === "evening" ? "text-[#f5cf84]" : "text-[#a56632]"
          }`}
        />
        <span className="hidden sm:inline">{profile.label}</span>
        <span className="tabular-nums opacity-80">{clockText}</span>
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-[#d6c4a9] bg-[#fbf7ee] p-1.5 text-[#281b12] shadow-xl"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#755e49]">
            Light over the Alps
          </div>
          <div className="space-y-0.5">
            {OPTIONS.map((opt) => {
              const selected = override === opt.value;
              const OptIcon =
                opt.value === "auto" ? Clock : PHASE_ICON[opt.value];
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChangeOverride(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                    selected
                      ? "bg-[#e9dcc6] font-semibold text-[#281b12]"
                      : "text-[#584434] hover:bg-[#f2e8d6]"
                  }`}
                >
                  <OptIcon className="h-3.5 w-3.5 text-[#9a5e32]" />
                  <span className="flex-1">{opt.label}</span>
                  {selected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4d7b2c]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
