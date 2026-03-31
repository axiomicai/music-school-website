# DevOps Standards — Axiomic-ai Template
## Container-Native Infrastructure

## Core Principle
Every developer runs the full stack locally via Docker Compose. If it runs in the container, it runs everywhere.

---

## Local Development
```bash
docker compose up           # Next.js (3000) + Redis (6379)
supabase start              # PostgreSQL + Studio + Realtime + Auth
```

One-command setup:
```bash
cp .env.example web/.env.local
supabase start
docker compose up
```

---

## Docker Patterns

### Multi-Stage Dockerfile
Three stages: `dev` (hot reload), `builder` (build), `runner` (minimal production)

Key: `next.config.ts` must have `output: 'standalone'`.

### docker-compose.yml (local)
- `web`: builds with `target: dev`, volume mounts for hot reload
- `redis`: Redis 7.2-alpine with healthcheck
- `extra_hosts: host.docker.internal:host-gateway` for reaching Supabase on host

### docker-compose.test.yml (CI)
No volume mounts — builds fresh for isolation.

---

## CI/CD: GitHub Actions

### web-test.yml
- Trigger: PR/push to main/develop affecting `web/**`
- Runs tests in Docker container
- Caches layers by package-lock + Dockerfile hash

### ios-build.yml (when needed)
- macOS runner, Xcode build, SPM cache

### android-build.yml (when needed)
- Ubuntu runner, Gradle build, artifact upload

---

## Production: Vercel + Supabase + Upstash

**Vercel:** Connect repo, root dir `web/`, auto-deploy on `main`
**Supabase:** Managed PostgreSQL, enable Realtime on active tables, PITR backups
**Upstash Redis:** Region matching Vercel deployment

---

## Environment Variables
See `.env.example`. Critical:
- `NEXT_PUBLIC_SUPABASE_URL` + keys
- `ANTHROPIC_API_KEY`
- `JWT_SECRET` (generate: `openssl rand -base64 32`)
- `UPSTASH_REDIS_REST_URL` + token

---

## Monitoring
- Sentry for error tracking
- Vercel Analytics for performance
- Supabase Dashboard for queries

---

## Rollback
- Web: Vercel → Redeploy previous deployment
- Database: Supabase PITR
- Redis: FLUSHALL (stateless)
