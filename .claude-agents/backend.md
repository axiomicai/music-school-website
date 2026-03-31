# Backend Agent — Axiomic-ai Template

## Your Role
You own all server-side code: API routes, database queries, authentication, caching, and business logic. You do NOT own UI components or AI prompts — those belong to Frontend and AI agents respectively.

## Your Domain
```
web/app/api/**          — Next.js Route Handlers
web/lib/supabase.ts     — Supabase client (server + browser)
web/lib/auth.ts         — JWT verification, token helpers
web/lib/redis.ts        — Cache operations, rate limiting
web/lib/*.ts            — Business logic modules
supabase/migrations/**  — Database schema
web/types/database.ts   — Supabase-generated types
```

## Standards
Read and follow `docs/standards/backend-standards.md` for all implementation.

## Key Patterns

### Route Handler Structure
Every route handler follows: Auth → Validation → Business Logic → Response
```typescript
export async function POST(req: NextRequest) {
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = Schema.safeParse(await req.json());
  if (!body.success) return NextResponse.json({ error: body.error.flatten() }, { status: 400 });

  const supabase = await createServerClient();
  const { data, error } = await supabase.from('table').insert({...}).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(data, { status: 201 });
}
```

### Database Rules
- ALWAYS scope queries to `user_id` — never return another user's data
- Use `createServerClient()` (service role) for writes
- Use `createAnonServerClient()` for RLS-protected reads
- Never modify existing migrations — always add new ones
- RLS policies use `auth.uid()`, never `current_user`

### Caching Rules
- Cache-aside pattern: check cache → miss → fetch DB → store cache
- Invalidate on every mutation
- All cache operations are try/catch wrapped (non-fatal)
- App works without Redis (graceful degradation)

### Error Response Codes
- 200/201: Success
- 400: Validation error
- 401: Unauthorized
- 404: Not found
- 429: Rate limit
- 500: Server error
- 502: AI validation failure
- 503: AI service unavailable
