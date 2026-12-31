import { NextResponse } from "next/server";
import { resolveAuthorizedBoxId } from "@/lib/serverAuth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { Compartment } from "@/types/picnic";

const VALID_COMPARTMENTS: Compartment[] = ["mains", "sides", "dessert"];

export async function POST(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  let body: {
    compartment?: Compartment;
    image_url?: string | null;
    thumb_url?: string | null;
    caption?: string;
    back_note?: string;
    taken_at?: string | null;
    unlock_at?: string | null;
    is_stashed?: boolean;
    opened_at?: string | null;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const compartment = body.compartment || "sides";
  if (!VALID_COMPARTMENTS.includes(compartment)) {
    return NextResponse.json({ error: "Invalid compartment." }, { status: 400 });
  }

  const { data: memory, error } = await admin
    .from("memories")
    .insert({
      box_id: boxId,
      compartment,
      image_url: body.image_url ?? null,
      thumb_url: body.thumb_url ?? null,
      caption: (body.caption || "").slice(0, 140),
      back_note: (body.back_note || "").slice(0, 600),
      taken_at: body.taken_at || null,
      unlock_at: body.unlock_at || null,
      is_stashed: Boolean(body.is_stashed),
      opened_at: body.opened_at ?? null,
    })
    .select(
      "id, box_id, compartment, image_url, thumb_url, caption, back_note, taken_at, unlock_at, is_stashed, opened_at, created_at"
    )
    .single();

  if (error || !memory) {
    return NextResponse.json(
      { error: error?.message || "Failed to save memory." },
      { status: 500 }
    );
  }

  return NextResponse.json({ memory }, { status: 201 });
}

export async function PATCH(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  let body: {
    id?: string;
    compartment?: Compartment;
    caption?: string;
    back_note?: string;
    taken_at?: string | null;
    unlock_at?: string | null;
    is_stashed?: boolean;
    opened_at?: string | null;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  if (!body.id) {
    return NextResponse.json({ error: "Missing memory id." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (body.compartment && VALID_COMPARTMENTS.includes(body.compartment)) {
    updates.compartment = body.compartment;
  }
  if ("caption" in body) updates.caption = (body.caption || "").slice(0, 140);
  if ("back_note" in body) updates.back_note = (body.back_note || "").slice(0, 600);
  if ("taken_at" in body) updates.taken_at = body.taken_at || null;
  if ("unlock_at" in body) updates.unlock_at = body.unlock_at || null;
  if ("is_stashed" in body) updates.is_stashed = Boolean(body.is_stashed);
  if ("opened_at" in body) updates.opened_at = body.opened_at;

  const { data: memory, error } = await admin
    .from("memories")
    .update(updates)
    .eq("id", body.id)
    .eq("box_id", boxId)
    .select(
      "id, box_id, compartment, image_url, thumb_url, caption, back_note, taken_at, unlock_at, is_stashed, opened_at, created_at"
    )
    .single();

  if (error || !memory) {
    return NextResponse.json(
      { error: error?.message || "Could not update memory." },
      { status: 500 }
    );
  }

  return NextResponse.json({ memory });
}

export async function DELETE(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  const boxId = await resolveAuthorizedBoxId(request);
  if (!boxId) {
    return NextResponse.json({ error: "Box is locked." }, { status: 401 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing memory id." }, { status: 400 });
  }

  const { error } = await admin
    .from("memories")
    .delete()
    .eq("id", id)
    .eq("box_id", boxId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
