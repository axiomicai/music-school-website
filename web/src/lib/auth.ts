import { createAnonServerClient, isSupabaseConfigured } from "./supabase";

export interface AdminUser {
  sub: string;
  email: string | null;
}

/**
 * Verify the request carries a valid Supabase session. Returns the admin user
 * or null. In demo mode (no Supabase env), returns a synthetic demo admin so
 * the admin UI remains explorable — mutations still no-op without a real DB.
 */
export async function verifyJWT(): Promise<AdminUser | null> {
  if (!isSupabaseConfigured()) {
    return { sub: "demo-admin", email: "demo@pathofraga.org" };
  }
  const supabase = await createAnonServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  return { sub: user.id, email: user.email ?? null };
}
