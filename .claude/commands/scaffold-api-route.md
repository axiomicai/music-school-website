# Scaffold API Route

Create a new Next.js API route handler following Axiomic-ai standards.

## Input Required
- **Resource name** (e.g., "projects", "tasks", "comments")
- **HTTP methods** needed (GET, POST, PATCH, DELETE)
- **Zod schema** fields for request validation
- **Whether it needs**: auth, rate limiting, caching, AI call

## Instructions

Create the route at `web/app/api/{resource}/route.ts` following this exact pattern:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { verifyJWT } from '@/lib/auth';
import { z } from 'zod';

// 1. Define Zod schema for input validation
const Create{Resource}Schema = z.object({
  // fields here
});

export async function POST(req: NextRequest) {
  // Step 1: Auth check — always first
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Step 2: Rate limiting (if needed)
  // const allowed = await checkRateLimit(user.sub, '{resource}-create', 50);
  // if (!allowed) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });

  // Step 3: Input validation with Zod
  const body = Create{Resource}Schema.safeParse(await req.json());
  if (!body.success) return NextResponse.json({ error: body.error.flatten() }, { status: 400 });

  // Step 4: Business logic
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from('{resource}')
    .insert({ ...body.data, user_id: user.sub })
    .select()
    .single();

  // Step 5: Error handling
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Step 6: Cache invalidation (if applicable)
  // await deleteCache(`{resource}:${user.sub}`);

  // Step 7: Return response
  return NextResponse.json(data, { status: 201 });
}

export async function GET(req: NextRequest) {
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Check cache first
  // const cached = await getCache(`{resource}:${user.sub}`);
  // if (cached) return NextResponse.json(cached);

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from('{resource}')
    .select('*')
    .eq('user_id', user.sub)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Cache result
  // await setCache(`{resource}:${user.sub}`, data, TTL.DEFAULT);

  return NextResponse.json(data);
}
```

For dynamic routes (`[id]/route.ts`), add:
- GET single: `.eq('id', params.id).eq('user_id', user.sub).single()`
- PATCH: validate partial schema, scope update to user
- DELETE: scope delete to user, return 204

## Checklist
- [ ] Route file created at correct path
- [ ] Zod schema defined for all input
- [ ] Auth check is first line of every handler
- [ ] All queries scoped to `user_id`
- [ ] Error responses use correct HTTP status codes
- [ ] Cache invalidation added if resource is cached
- [ ] Rate limiting added if resource involves AI/expensive operations
