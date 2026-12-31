import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/crypto";
import { getSupabaseAdminClient } from "@/lib/supabase";

/**
 * Resolves the authorized `boxId` from either:
 * 1) The signed HttpOnly PIN session cookie, OR
 * 2) A Supabase Auth Magic Link Bearer JWT whose email is in `boxes.member_emails`.
 */
export async function resolveAuthorizedBoxId(
  request: Request
): Promise<string | null> {
  const admin = getSupabaseAdminClient();
  if (!admin) return null;

  // 1. Check signed PIN session cookie
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (session?.boxId) {
    return session.boxId;
  }

  // 2. Check optional Supabase Magic Link Bearer JWT
  const authHeader = request.headers.get("authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    const jwt = authHeader.slice(7).trim();
    const {
      data: { user },
    } = await admin.auth.getUser(jwt);
    if (user?.email) {
      const { data: box } = await admin
        .from("boxes")
        .select("id")
        .contains("member_emails", [user.email.toLowerCase()])
        .limit(1)
        .maybeSingle();
      if (box?.id) return box.id;
    }
  }

  return null;
}
