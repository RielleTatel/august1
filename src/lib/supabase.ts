import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

function getPublicUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
}

function getPublishableKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY
  );
}

function getSecretKey(): string | undefined {
  return (
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function isSupabasePublicConfigured(): boolean {
  return Boolean(getPublicUrl() && getPublishableKey());
}

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(getPublicUrl() && getSecretKey());
}

export function getSupabaseBrowserClient(): SupabaseClient | null {
  const url = getPublicUrl();
  const key = getPublishableKey();
  if (!url || !key) return null;
  if (!browserClient) {
    browserClient = createClient(url, key);
  }
  return browserClient;
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = getPublicUrl();
  const key = getSecretKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
