import { createInitialMockBox, createInitialMockMemories } from "@/lib/mockData";
import type { Box, Compartment, Memory } from "@/types/picnic";

const DB_NAME = "picnic_lunchbox_local_v1";
const STORE_NAME = "state";
const STATE_KEY = "demo_box_state";

interface LocalPersistedState {
  box: Box;
  memories: Memory[];
}

function openLocalDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readLocalState(): Promise<LocalPersistedState | null> {
  try {
    const db = await openLocalDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(STATE_KEY);
      getReq.onsuccess = () => resolve((getReq.result as LocalPersistedState) ?? null);
      getReq.onerror = () => reject(getReq.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      return raw ? (JSON.parse(raw) as LocalPersistedState) : null;
    } catch {
      return null;
    }
  }
}

async function writeLocalState(state: LocalPersistedState): Promise<void> {
  try {
    const db = await openLocalDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put(state, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }
}

export async function loadDemoBoxData(): Promise<{ box: Box; memories: Memory[] }> {
  const existing = await readLocalState();
  if (existing && existing.box && Array.isArray(existing.memories)) {
    return existing;
  }
  const fresh: LocalPersistedState = {
    box: createInitialMockBox(),
    memories: createInitialMockMemories(),
  };
  await writeLocalState(fresh);
  return fresh;
}

export async function saveDemoBoxData(box: Box, memories: Memory[]): Promise<void> {
  await writeLocalState({ box, memories });
}

export async function resetDemoBoxData(): Promise<{ box: Box; memories: Memory[] }> {
  const fresh: LocalPersistedState = {
    box: createInitialMockBox(),
    memories: createInitialMockMemories(),
  };
  await writeLocalState(fresh);
  return fresh;
}

// ============================================================================
// Server / Supabase Mode API Client Helpers
// ============================================================================

export interface CreateMemoryInput {
  compartment: Compartment;
  image_url: string | null;
  thumb_url: string | null;
  caption: string;
  back_note: string;
  taken_at: string | null;
  unlock_at: string | null;
  is_stashed: boolean;
  opened_at: string | null;
}

export interface UpdateMemoryInput {
  id: string;
  compartment?: Compartment;
  caption?: string;
  back_note?: string;
  taken_at?: string | null;
  unlock_at?: string | null;
  is_stashed?: boolean;
  opened_at?: string | null;
}

export interface UpdateBoxInput {
  pinned_photo_id?: string | null;
  countdown_label?: string | null;
  countdown_date?: string | null;
}

export async function apiCheckSession(): Promise<{
  supabaseConfigured: boolean;
  authenticated: boolean;
  hasExistingBox: boolean;
  boxId?: string;
}> {
  const res = await fetch("/api/auth/session", { cache: "no-store" });
  if (!res.ok) {
    return { supabaseConfigured: false, authenticated: false, hasExistingBox: false };
  }
  return res.json();
}

export async function apiSubmitPin(payload: {
  pin: string;
  mode: "unlock" | "setup";
  countdownLabel?: string;
  countdownDate?: string | null;
  memberEmails?: string[];
}): Promise<{ ok: boolean; error?: string; box?: Box }> {
  const res = await fetch("/api/auth/pin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    return { ok: false, error: data.error || "Unable to unlock box." };
  }
  return { ok: true, box: data.box };
}

export async function apiSignOut(): Promise<void> {
  await fetch("/api/auth/session", { method: "DELETE" });
}

export async function apiFetchBoxAndMemories(accessToken?: string): Promise<{
  box: Box;
  memories: Memory[];
}> {
  const headers: Record<string, string> = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch("/api/box", { cache: "no-store", headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to load lunchbox.");
  }
  return res.json();
}

export async function apiUpdateBox(
  input: UpdateBoxInput,
  accessToken?: string
): Promise<Box> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch("/api/box", {
    method: "PATCH",
    headers,
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update box settings.");
  }
  const data = await res.json();
  return data.box;
}

export async function apiUploadCompressedPhoto(
  mainBlob: Blob,
  thumbBlob: Blob,
  mimeType: string,
  accessToken?: string
): Promise<{ image_url: string; thumb_url: string }> {
  const ext = mimeType.includes("webp") ? "webp" : "jpg";
  const form = new FormData();
  form.append("main", mainBlob, `photo.${ext}`);
  form.append("thumb", thumbBlob, `thumb.${ext}`);
  const headers: Record<string, string> = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch("/api/box/memories/upload", {
    method: "POST",
    headers,
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to upload photo.");
  }
  return res.json();
}

export async function apiCreateMemory(
  input: CreateMemoryInput,
  accessToken?: string
): Promise<Memory> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch("/api/box/memories", {
    method: "POST",
    headers,
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to save memory.");
  }
  const data = await res.json();
  return data.memory;
}

export async function apiUpdateMemory(
  input: UpdateMemoryInput,
  accessToken?: string
): Promise<Memory> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch("/api/box/memories", {
    method: "PATCH",
    headers,
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update memory.");
  }
  const data = await res.json();
  return data.memory;
}

export async function apiDeleteMemory(
  id: string,
  accessToken?: string
): Promise<void> {
  const headers: Record<string, string> = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch(`/api/box/memories?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to delete memory.");
  }
}
