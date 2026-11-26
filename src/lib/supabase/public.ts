import { createClient } from "@supabase/supabase-js";

/**
 * Anonymous client for the public site. It never reads cookies, so pages stay
 * static and are refreshed on demand when the panel saves (revalidatePath).
 */
export function createPublicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
