import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/crypto";
import { getSupabaseAdminClient, isSupabaseAdminConfigured } from "@/lib/supabase";

export async function GET() {
  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json({
      supabaseConfigured: false,
      authenticated: false,
      hasExistingBox: false,
    });
  }

  const admin = getSupabaseAdminClient()!;
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  const defaultBoxId = process.env.NEXT_PUBLIC_DEFAULT_BOX_ID || null;
  let query = admin.from("boxes").select("id").limit(1);
  if (defaultBoxId) {
    query = query.eq("id", defaultBoxId);
  }
  const { data: boxes } = await query;
  const hasExistingBox = Boolean(boxes && boxes.length > 0);

  if (session?.boxId) {
    const { data: box } = await admin
      .from("boxes")
      .select("id")
      .eq("id", session.boxId)
      .maybeSingle();

    if (box) {
      return NextResponse.json({
        supabaseConfigured: true,
        authenticated: true,
        hasExistingBox: true,
        boxId: box.id,
      });
    }
  }

  return NextResponse.json({
    supabaseConfigured: true,
    authenticated: false,
    hasExistingBox,
  });
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
