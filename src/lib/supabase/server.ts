import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// The secret key (sb_secret_...) from Supabase → Project Settings → API Keys.
// Older projects can use the legacy service_role key instead; both give full server access.
const secretKey = () => process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

/** True when the Supabase keys are set (in .env.local or Vercel settings). */
export function isSupabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && secretKey());
}

let client: SupabaseClient | null = null;

/**
 * Server-only Supabase client using the secret key.
 * Never import this from a Client Component: the key must stay on the server.
 */
export function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = secretKey();
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Add SUPABASE_URL and SUPABASE_SECRET_KEY to .env.local (see README).",
    );
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
