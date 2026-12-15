import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Read-only Supabase client for published SEO content.
 *
 * This uses the ANON (publishable) key only. That key is safe to expose — it is
 * inlined into the client bundle by NEXT_PUBLIC_* and is gated server-side by
 * row-level security. The service_role key must never appear in this app: it
 * bypasses RLS entirely and would hand full write access to anyone who opened
 * devtools. Content is written by the separate Python service.
 *
 * Built on first use rather than at import time. `createClient` throws when the
 * URL is missing, and calling it at module scope made that throw happen during
 * `next build` — so a checkout without the env vars could not be built at all,
 * even though nothing in the build needs to reach Supabase. Deferring it means
 * only a request that genuinely needs content can fail, and it fails naming the
 * variables that are missing.
 */
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Supabase is not configured — set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  client = createClient(url, anonKey);
  return client;
}
