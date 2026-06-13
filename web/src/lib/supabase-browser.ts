"use client";

import { createBrowserClient as createSsrBrowserClient } from "@supabase/ssr";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Client-safe check (NEXT_PUBLIC_ vars are inlined at build). */
export function isSupabaseConfiguredClient(): boolean {
  return Boolean(URL && ANON_KEY);
}

/** Browser Supabase client for login + direct Storage uploads. */
export function createBrowserClient() {
  return createSsrBrowserClient(URL!, ANON_KEY!);
}
