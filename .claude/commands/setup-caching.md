# Setup Caching

Configure Upstash Redis for serverless caching with cache-aside pattern.

## Files to Create

### 1. Redis Client — `web/lib/redis.ts`
```typescript
import { Redis } from '@upstash/redis';

// Graceful degradation when Redis not configured
const redis = process.env.UPSTASH_REDIS_REST_URL
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

// TTL constants (seconds)
export const TTL = {
  SHORT: 300,        // 5 minutes
  DEFAULT: 3600,     // 1 hour
  LONG: 43200,       // 12 hours
  DAY: 86400,        // 24 hours
  RATE_LIMIT: 3600,  // 1 hour window
} as const;

export async function getCache<T>(key: string): Promise<T | null> {
  if (!redis) return null;
  try {
    return await redis.get<T>(key);
  } catch {
    return null;
  }
}

export async function setCache<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  if (!redis) return;
  try {
    await redis.set(key, value, { ex: ttlSeconds });
  } catch {
    // Cache write failure is non-fatal
  }
}

export async function deleteCache(key: string): Promise<void> {
  if (!redis) return;
  try {
    await redis.del(key);
  } catch {
    // Cache delete failure is non-fatal
  }
}

export async function checkRateLimit(
  userId: string,
  action: string,
  maxPerHour: number
): Promise<boolean> {
  if (!redis) return true; // No Redis = no rate limiting
  const key = `ratelimit:${action}:${userId}`;
  try {
    const count = await redis.incr(key);
    if (count === 1) await redis.expire(key, TTL.RATE_LIMIT);
    return count <= maxPerHour;
  } catch {
    return true;
  }
}
```

### 2. Cache-Aside Pattern Usage
```typescript
// In API route:
import { getCache, setCache, deleteCache, TTL } from '@/lib/redis';

export async function GET(req: NextRequest) {
  const user = await verifyJWT(req);

  // 1. Check cache
  const cacheKey = `{resource}:${user.sub}`;
  const cached = await getCache<{Resource}[]>(cacheKey);
  if (cached) return NextResponse.json(cached);

  // 2. Cache miss — fetch from DB
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from('{resource}')
    .select('*')
    .eq('user_id', user.sub);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // 3. Store in cache
  await setCache(cacheKey, data, TTL.DEFAULT);

  return NextResponse.json(data);
}

// On mutation — invalidate cache:
export async function POST(req: NextRequest) {
  // ... create resource
  await deleteCache(`{resource}:${user.sub}`);
  return NextResponse.json(data, { status: 201 });
}
```

### 3. Cache Key Conventions
```
{resource}:{userId}              # User-scoped list cache
{resource}:detail:{resourceId}   # Single resource cache
user:tz:{userId}                 # User timezone
ratelimit:{action}:{userId}      # Rate limit counter
ai:conversation:{userId}         # Multi-turn AI conversation history
```

## Rules
- Cache is always optional — app works without Redis
- All cache operations are wrapped in try/catch (non-fatal)
- Invalidate on every mutation (create, update, delete)
- Use TTL constants, never hardcode durations
- Rate limiting returns `true` (allow) when Redis is down
- Never cache sensitive data (tokens, passwords)
- Cache key format: `{domain}:{scope}:{id}`

## Docker Redis for Local Dev
Already included in `docker-compose.yml`:
```yaml
redis:
  image: redis:7.2-alpine
  ports: ["6379:6379"]
```

For local dev without Docker, set `UPSTASH_REDIS_REST_URL` to empty — caching becomes a no-op.

## Checklist
- [ ] Redis client with graceful degradation
- [ ] TTL constants defined
- [ ] getCache, setCache, deleteCache helpers
- [ ] checkRateLimit helper
- [ ] Cache-aside pattern in API routes
- [ ] Cache invalidation on mutations
- [ ] Local Redis via Docker Compose
