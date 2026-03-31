# Setup Authentication

Configure Supabase Auth with middleware session management, protected routes, and auth UI.

## Architecture

```
Browser → Middleware (refresh session) → App/API Route
                                           ↓
                                    verifyJWT(req) → user.sub, user.email
```

## Files to Create/Configure

### 1. Supabase Auth Client — `web/lib/supabase.ts`

```typescript
import { createServerClient as createSupabaseServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createServerClient() {
  const cookieStore = await cookies();
  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );
}

export async function createAnonServerClient() {
  const cookieStore = await cookies();
  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );
}
```

### 2. Browser Client — `web/lib/supabase-browser.ts`
```typescript
import { createBrowserClient } from '@supabase/ssr';

export function createBrowserSupabaseClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

### 3. Middleware — `web/middleware.ts`
```typescript
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const AUTH_PAGES = ['/login', '/register'];
const PROTECTED_PREFIXES = ['/dashboard', '/settings']; // add your app routes

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;

  // Redirect logged-in users away from auth pages
  if (user && AUTH_PAGES.some(p => path.startsWith(p))) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect unauthenticated users to login
  if (!user && PROTECTED_PREFIXES.some(p => path.startsWith(p))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Clean up OAuth code from URL
  if (request.nextUrl.searchParams.has('code') && !path.startsWith('/auth/callback')) {
    const cleanUrl = new URL(path, request.url);
    return NextResponse.redirect(cleanUrl);
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
};
```

### 4. Auth Callback — `web/app/auth/callback/route.ts`
```typescript
import { createAnonServerClient } from '@/lib/supabase';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    const supabase = await createAnonServerClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL('/dashboard', request.url));
}
```

### 5. Auth Store — `web/lib/stores/authStore.ts`
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthStore {
  user: { id: string; email: string } | null;
  authReady: boolean;
  setUser: (user: { id: string; email: string } | null) => void;
  setAuthReady: (ready: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      authReady: false,
      setUser: (user) => set({ user }),
      setAuthReady: (ready) => set({ authReady: ready }),
    }),
    { name: 'app-auth', partialize: (s) => ({ user: s.user }) }
  )
);
```

### 6. Auth Sync Provider — `web/components/SupabaseAuthSync.tsx`
```typescript
'use client';
import { useEffect } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase-browser';
import { useAuthStore } from '@/lib/stores/authStore';

export function SupabaseAuthSync() {
  const { setUser, setAuthReady } = useAuthStore();

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user ? { id: user.id, email: user.email! } : null);
      setAuthReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email! } : null);
    });

    return () => subscription.unsubscribe();
  }, [setUser, setAuthReady]);

  return null;
}
```

### 7. Login Page — `web/app/(auth)/login/page.tsx`
Use Supabase Auth UI or custom form calling `supabase.auth.signInWithPassword()`.

### 8. JWT Verification for API Routes — `web/lib/auth.ts`
```typescript
import { createAnonServerClient } from '@/lib/supabase';
import { NextRequest } from 'next/server';

export async function verifyJWT(req: NextRequest) {
  const supabase = await createAnonServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  return { sub: user.id, email: user.email! };
}
```

## Supabase Dashboard Setup
1. Enable email/password auth
2. Configure OAuth providers (Google, GitHub) if needed
3. Set redirect URLs: `http://localhost:3000/auth/callback`, `https://your-app.vercel.app/auth/callback`

## Checklist
- [ ] Supabase server client with cookie management
- [ ] Browser client for client components
- [ ] Middleware with session refresh + route protection
- [ ] Auth callback route for OAuth
- [ ] Auth Zustand store
- [ ] Auth sync provider in root layout
- [ ] Login/register pages
- [ ] API route verification helper
