import type { LightingOverride, LightingPhase } from "@/types/picnic";

export interface LightingProfile {
  phase: LightingPhase;
  label: string;
  description: string;
  isDark: boolean;
}

export const LIGHTING_PROFILES: Record<LightingPhase, LightingProfile> = {
  morning: {
    phase: "morning",
    label: "Alpine morning",
    description: "Crisp morning light across the Swiss Alps",
    isDark: false,
  },
  afternoon: {
    phase: "afternoon",
    label: "Sunlit afternoon",
    description: "Clear blue sky over the lake and meadow",
    isDark: false,
  },
  golden: {
    phase: "golden",
    label: "Alpenglow",
    description: "Warm golden-hour light over the peaks",
    isDark: false,
  },
  evening: {
    phase: "evening",
    label: "New Year's night",
    description: "Starry Swiss Alps with New Year's fireworks",
    isDark: true,
  },
};

export function getLightingPhaseForHour(hour: number): LightingPhase {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 19) return "golden";
  return "evening";
}

export function resolveLightingPhase(
  override: LightingOverride,
  date: Date = new Date()
): LightingPhase {
  if (override !== "auto") return override;
  return getLightingPhaseForHour(date.getHours());
}

export function formatLocalClock(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}
