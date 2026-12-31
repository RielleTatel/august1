import { NextResponse } from "next/server";
import { resolveAuthorizedBoxId } from "@/lib/serverAuth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { Memory } from "@/types/picnic";

function maskLockedMemory(row: Memory, nowMs: number): Memory {
  if (!row.unlock_at || row.is_stashed) {
    return { ...row, is_locked: false };
  }
  const unlockMs = new Date(row.unlock_at).getTime();
  if (Number.isFinite(unlockMs) && unlockMs > nowMs) {
    return {
      ...row,
      image_url: null,
      thumb_url: null,
      caption: "Sealed Packed Lunch",
      back_note: "",
      is_locked: true,
    };
  }
  return { ...row, is_locked: false };
}

export async function GET(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  const [{ data: box, error: boxErr }, { data: memories, error: memErr }] =
    await Promise.all([
      admin
        .from("boxes")
        .select("id, pinned_photo_id, countdown_label, countdown_date, created_at")
        .eq("id", boxId)
        .single(),
      admin
        .from("memories")
        .select(
          "id, box_id, compartment, image_url, thumb_url, caption, back_note, taken_at, unlock_at, is_stashed, opened_at, created_at"
        )
        .eq("box_id", boxId)
        .order("created_at", { ascending: false }),
    ]);

  if (boxErr || !box) {
    return NextResponse.json(
      { error: boxErr?.message || "Lunchbox not found." },
      { status: 404 }
    );
  }

  if (memErr) {
    return NextResponse.json({ error: memErr.message }, { status: 500 });
  }

  const nowMs = Date.now();
  const safeMemories = ((memories || []) as Memory[]).map((m) =>
    maskLockedMemory(m, nowMs)
  );

  return NextResponse.json({ box, memories: safeMemories });
}

export async function PATCH(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  let body: {
    pinned_photo_id?: string | null;
    countdown_label?: string | null;
    countdown_date?: string | null;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if ("pinned_photo_id" in body) updates.pinned_photo_id = body.pinned_photo_id;
  if ("countdown_label" in body) updates.countdown_label = body.countdown_label;
  if ("countdown_date" in body) updates.countdown_date = body.countdown_date;

  const { data: box, error } = await admin
    .from("boxes")
    .update(updates)
    .eq("id", boxId)
    .select("id, pinned_photo_id, countdown_label, countdown_date, created_at")
    .single();

  if (error || !box) {
    return NextResponse.json(
      { error: error?.message || "Could not update lunchbox." },
      { status: 500 }
    );
  }

  return NextResponse.json({ box });
}
