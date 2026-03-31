# Run Deployment

Deploy the application to Vercel and verify production.

## Pre-Deploy Checklist
- [ ] All tests passing (`npm run test`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] Environment variables set in Vercel dashboard
- [ ] Supabase migrations applied to production
- [ ] No secrets in committed code

## Deploy Steps

### 1. Verify build
```bash
cd web && npm run build
```

### 2. Push to main (triggers Vercel auto-deploy)
```bash
git push origin main
```

### 3. Monitor deployment
Check Vercel dashboard for build status. If using Vercel CLI:
```bash
vercel --prod
```

### 4. Post-deploy verification
1. Visit production URL
2. Check critical pages load
3. Test auth flow (login/register)
4. Test core feature flow
5. Check Vercel function logs for errors
6. Verify Supabase connection (data loads)
7. Verify Redis connection (caching works)

### 5. Database migrations (if any)
```bash
supabase db push --db-url "postgresql://postgres:{password}@{host}:5432/postgres"
```

### 6. Rollback (if needed)
- Vercel: Deployments → click "Redeploy" on previous successful deployment
- Database: Supabase PITR restore via dashboard
- Redis: `FLUSHALL` if cache is corrupted (stateless, safe to clear)

## Environment Variables Required
Verify all are set in Vercel:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ANTHROPIC_API_KEY`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_APP_URL` (production URL)
