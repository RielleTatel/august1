export type Compartment = "mains" | "sides" | "dessert";

export interface Box {
  id: string;
  pinned_photo_id: string | null;
  countdown_label: string | null;
  countdown_date: string | null;
  created_at?: string;
}

export interface Memory {
  id: string;
  box_id: string;
  compartment: Compartment;
  image_url: string | null;
  thumb_url: string | null;
  caption: string;
  back_note: string;
  taken_at: string | null;
  unlock_at: string | null;
  is_stashed: boolean;
  opened_at: string | null;
  created_at: string;
  /** True when unlock_at is in the future (content may be masked by server) */
  is_locked?: boolean;
}

export type LightingPhase = "morning" | "afternoon" | "golden" | "evening";
export type LightingOverride = "auto" | LightingPhase;

export type BackendMode = "demo" | "supabase";

export interface CompartmentMeta {
  id: Compartment;
  label: string;
  subtitle: string;
  emptyTitle: string;
  emptyHint: string;
  accentClass: string;
}

export const COMPARTMENTS: CompartmentMeta[] = [
  {
    id: "mains",
    label: "Mains",
    subtitle: "Dates & trips",
    emptyTitle: "No dates packed yet",
    emptyHint: "Tuck a favorite trip photo or wrap a future date as a Packed Lunch.",
    accentClass: "text-[#8c4a32]",
  },
  {
    id: "sides",
    label: "Sides",
    subtitle: "Everyday snapshots & receipts",
    emptyTitle: "Room for little moments",
    emptyHint: "Drop an iced coffee snapshot, train ticket, or quick Pack a Snack.",
    accentClass: "text-[#4e6b53]",
  },
  {
    id: "dessert",
    label: "Dessert",
    subtitle: "Short notes & inside jokes",
    emptyTitle: "Save room for dessert",
    emptyHint: "Jot a short inside joke, quote, or love note on a pocket card.",
    accentClass: "text-[#9c6928]",
  },
];

export function isMemoryLocked(memory: Memory, nowMs: number = Date.now()): boolean {
  if (memory.is_locked) return true;
  if (!memory.unlock_at) return false;
  const unlockMs = new Date(memory.unlock_at).getTime();
  return Number.isFinite(unlockMs) && unlockMs > nowMs;
}
