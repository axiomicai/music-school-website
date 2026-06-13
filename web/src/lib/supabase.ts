import { createServerClient as createSsrServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * True when the public Supabase env vars are present. When false the whole app
 * runs in "demo mode" — query helpers return seeded demo data and the admin
 * is reachable without auth (graceful degradation, per project standards).
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(URL && ANON_KEY);
}

/**
 * Server client bound to request cookies, using the ANON key so RLS applies and
 * the authenticated session (if any) is respected. Use for reads and auth checks.
 */
export async function createAnonServerClient() {
  const cookieStore = await cookies();
  return createSsrServerClient(URL!, ANON_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (toSet) => {
        try {
          toSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component — safe to ignore; middleware refreshes.
        }
      },
    },
  });
}

/**
 * Service-role server client. Bypasses RLS — use ONLY in route handlers AFTER
 * verifying the caller is the authenticated admin (verifyJWT).
 */
export async function createServerClient() {
  const cookieStore = await cookies();
  return createSsrServerClient(URL!, SERVICE_ROLE_KEY ?? ANON_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: () => {
        /* service-role client does not mutate session cookies */
      },
    },
  });
}
