# Backend Standards — Axiomic-ai Template
## Next.js API Routes on Vercel

## Architecture: No Separate Backend

All API logic lives inside Next.js as **Route Handlers** (`web/app/api/`). Vercel deploys them as serverless functions automatically.

**Stack:**
- Next.js App Router — Route Handlers
- TypeScript 5.0+
- Supabase (`@supabase/supabase-js` + `@supabase/ssr`) — PostgreSQL + Realtime + Auth
- Upstash Redis (`@upstash/redis`) — serverless cache
- Anthropic SDK (`@anthropic-ai/sdk`) — Claude AI
- `zod` — request validation + schema enforcement

---

## Route Handler Pattern

Every route handler follows this exact structure:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { verifyJWT } from '@/lib/auth';
import { z } from 'zod';

const CreateSchema = z.object({
  name: z.string().min(1).max(255),
  // ... fields
});

export async function POST(req: NextRequest) {
  // 1. Auth check — always first
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // 2. Input validation with Zod
  const body = CreateSchema.safeParse(await req.json());
  if (!body.success) return NextResponse.json({ error: body.error.flatten() }, { status: 400 });

  // 3. Business logic
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from('table')
    .insert({ ...body.data, user_id: user.sub })
    .select()
    .single();

  // 4. Error handling
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // 5. Return response
  return NextResponse.json(data, { status: 201 });
}
```

**Rules:**
- Auth check always first — return 401 before touching DB
- Zod parse all request bodies — never trust raw input
- Always scope queries to `user_id` — never return another user's data
- Return typed error objects with appropriate HTTP status codes

---

## Authentication

### Supabase Auth
- Primary auth via Supabase (email/password, OAuth)
- Session managed via httpOnly cookies
- Middleware refreshes session on every request

### `verifyJWT(req)` Pattern
```typescript
export async function verifyJWT(req: NextRequest) {
  const supabase = await createAnonServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  return { sub: user.id, email: user.email! };
}
```

---

## Supabase Patterns

### Client Selection
- `createServerClient()` — Service role key (bypasses RLS) for admin operations
- `createAnonServerClient()` — Anon key (respects RLS) for user-context queries

### Row Level Security
All tables have RLS enabled. When using service role, be explicit about `user_id` filtering.

### Realtime
After writes to enabled tables, Supabase automatically broadcasts changes. No server-side code needed.

---

## Caching (Upstash Redis)

### Cache-Aside Pattern
```typescript
const cached = await getCache<T>(`key:${userId}`);
if (cached) return NextResponse.json(cached);
// ... fetch from DB, then:
await setCache(`key:${userId}`, data, TTL.DEFAULT);
```

### Cache Invalidation
Invalidate on every mutation:
```typescript
await deleteCache(`key:${userId}`);
```

### Rate Limiting
```typescript
const allowed = await checkRateLimit(userId, 'action', maxPerHour);
if (!allowed) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
```

---

## Error Handling

| Code | When |
|------|------|
| 200/201 | Success |
| 400 | Validation error (Zod) |
| 401 | Missing/invalid auth |
| 403 | Authenticated but unauthorized |
| 404 | Not found |
| 429 | Rate limit |
| 500 | Server error |
| 502 | AI validation failure |
| 503 | AI unavailable |

---

## Parallel Data Fetching
```typescript
const [result1, result2] = await Promise.all([
  supabase.from('table1').select('*').eq('user_id', userId),
  supabase.from('table2').select('*').eq('user_id', userId),
]);
```

---

## Migration Workflow
```bash
supabase migration new <name>    # Create
supabase db reset                # Apply locally
supabase db push --db-url <url>  # Apply to production
```
Never modify existing migrations — always add new ones.

---

## Testing
```typescript
jest.mock('@/lib/auth', () => ({ verifyJWT: jest.fn() }));
jest.mock('@/lib/supabase', () => ({ createServerClient: jest.fn() }));

test('returns 401 for unauthenticated', async () => {
  (verifyJWT as jest.Mock).mockResolvedValue(null);
  const res = await GET(new NextRequest('http://localhost/api/resource'));
  expect(res.status).toBe(401);
});
```
