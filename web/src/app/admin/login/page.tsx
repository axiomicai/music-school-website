"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, Loader2 } from "lucide-react";
import {
  createBrowserClient,
  isSupabaseConfiguredClient,
} from "@/lib/supabase-browser";

export default function AdminLoginPage() {
  const router = useRouter();
  const demo = !isSupabaseConfiguredClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (demo) {
      router.push("/admin");
      return;
    }

    setLoading(true);
    const supabase = createBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory p-4">
      <div className="w-full max-w-sm rounded-2xl border border-maroon-dark/10 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-maroon-dark">
            <Image src="/images/logo-light.png" alt="Path of Raga" width={44} height={44} className="h-11 w-11" />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon-dark">
            Path of Raga
          </h1>
          <p className="mt-1 text-sm text-maroon-dark/60">
            Sign in to manage your site
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-medium text-maroon-dark/70"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="you@pathofraga.org"
              className="w-full rounded-lg border border-maroon-dark/20 bg-white px-3 py-2 text-sm text-maroon-dark placeholder:text-maroon-dark/30 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-xs font-medium text-maroon-dark/70"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="Enter password"
              className="w-full rounded-lg border border-maroon-dark/20 bg-white px-3 py-2 text-sm text-maroon-dark placeholder:text-maroon-dark/30 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            {demo ? "Enter Demo Admin" : "Sign In"}
          </button>
        </form>

        {demo && (
          <p className="mt-6 text-center text-xs text-maroon-dark/40">
            Demo mode — authentication is inactive until Supabase is connected.
          </p>
        )}
      </div>
    </div>
  );
}
