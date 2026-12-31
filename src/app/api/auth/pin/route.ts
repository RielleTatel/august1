import { NextResponse } from "next/server";
import {
  createSessionToken,
  hashPin,
  SESSION_COOKIE_NAME,
  verifyPin,
} from "@/lib/crypto";
import { getSupabaseAdminClient } from "@/lib/supabase";

/**
 * Single-couple private PIN route for Gab & Brey's picnic basket.
 * - If no box exists yet, sets Gab & Brey's PIN once and creates their single basket.
 * - Once created, refuses creating additional boxes and only verifies against their basket PIN.
 */
export async function POST(request: Request) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Supabase is not configured on this server." },
      { status: 503 }
    );
  }

  let body: { pin?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const pin = (body.pin || "").trim();
  if (!/^\d{4,8}$/.test(pin)) {
    return NextResponse.json(
      { error: "Please enter a 4 to 8 digit PIN." },
      { status: 400 }
    );
  }

  const defaultBoxId = process.env.NEXT_PUBLIC_DEFAULT_BOX_ID || null;
  let query = admin
    .from("boxes")
    .select("id, pin_hash, pinned_photo_id, countdown_label, countdown_date, created_at")
    .order("created_at", { ascending: true })
    .limit(1);

  if (defaultBoxId) {
    query = query.eq("id", defaultBoxId);
  }

  const { data: existingBoxes, error: queryErr } = await query;
  if (queryErr) {
    return NextResponse.json({ error: queryErr.message }, { status: 500 });
  }

  // First-time initialization: create Gab & Brey's single private basket once
  if (!existingBoxes || existingBoxes.length === 0) {
    const pinHash = hashPin(pin);
    const { data: created, error: createErr } = await admin
      .from("boxes")
      .insert({
        pin_hash: pinHash,
        countdown_label: "Our next date",
        countdown_date: null,
      })
      .select("id, pinned_photo_id, countdown_label, countdown_date, created_at")
      .single();

    if (createErr || !created) {
      return NextResponse.json(
        { error: createErr?.message || "Could not initialize basket." },
        { status: 500 }
      );
    }

    const token = createSessionToken(created.id);
    const response = NextResponse.json({ box: created });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  }

  // Single basket already exists — verify Gab & Brey's PIN only
  const ourBox = existingBoxes[0];
  if (!verifyPin(pin, ourBox.pin_hash)) {
    return NextResponse.json(
      { error: "That PIN didn't unlock the basket. Try again." },
      { status: 401 }
    );
  }

  const token = createSessionToken(ourBox.id);
  const { pin_hash: _hidden, ...safeBox } = ourBox;
  void _hidden;

  const response = NextResponse.json({ box: safeBox });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
