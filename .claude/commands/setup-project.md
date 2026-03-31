# Setup New Project from Template

Initialize a new Axiomic-ai project with the full foundation stack.

## Input Required
- **Project name** (kebab-case)
- **Description** (1 sentence)
- **Features needed**: auth, AI, realtime, caching (all on by default)

## Steps

### 1. Initialize Next.js App
```bash
cd web
npx create-next-app@latest . --typescript --tailwind --app --src-dir=false --import-alias="@/*"
```

### 2. Install Dependencies

**Core:**
```bash
npm install @supabase/supabase-js @supabase/ssr zustand @tanstack/react-query zod
```

**AI:**
```bash
npm install @anthropic-ai/sdk
```

**Auth & Security:**
```bash
npm install jose bcryptjs
npm install -D @types/bcryptjs
```

**Caching:**
```bash
npm install @upstash/redis
```

**UI:**
```bash
npx shadcn@latest init --style base-nova --base-color neutral --css-variables
npx shadcn@latest add button card dialog badge avatar input textarea tabs sheet toast scroll-area progress
npm install lucide-react recharts motion
```

**Fonts (in layout.tsx):**
```typescript
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});
```

### 3. Configure TypeScript
Ensure `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "strict": true,
    "paths": { "@/*": ["./*"] }
  }
}
```

### 4. Configure Next.js
`next.config.ts`:
```typescript
const nextConfig = {
  output: 'standalone',
};
export default nextConfig;
```

### 5. Create Foundation Files
Copy from template:
- `web/lib/supabase.ts` — Server + browser + mock clients
- `web/lib/claude.ts` — generateStructuredOutput + streamConversationResponse
- `web/lib/redis.ts` — getCache, setCache, checkRateLimit
- `web/lib/auth.ts` — verifyJWT, token helpers
- `web/lib/utils.ts` — cn() helper
- `web/lib/date.ts` — timezone-aware date utilities
- `web/lib/realtime-bus.ts` — In-app event bus
- `web/middleware.ts` — Session refresh + route protection
- `web/components/Providers.tsx` — QueryClient + Theme + Auth sync
- `web/components/layout/AppShell.tsx` — App shell with sidebar

### 6. Environment Setup
Copy `.env.example` and configure:
```bash
cp .env.example web/.env.local
```

### 7. Supabase Setup
```bash
supabase init
supabase start
```
Create initial migration with users table.

### 8. Docker Setup
Copy from template:
- `docker-compose.yml` — Web + Redis for local dev
- `docker-compose.test.yml` — CI test environment
- `web/Dockerfile` — Multi-stage (dev/builder/runner)

### 9. CI/CD Setup
Copy from template:
- `.github/workflows/web-test.yml`

### 10. Verify
```bash
docker compose up
# Visit http://localhost:3000
```

## Checklist
- [ ] Next.js app initialized with TypeScript + Tailwind
- [ ] All dependencies installed
- [ ] Foundation lib files created
- [ ] shadcn/ui initialized with base components
- [ ] Environment variables configured
- [ ] Supabase initialized with initial migration
- [ ] Docker Compose working
- [ ] CI workflow configured
- [ ] App loads at localhost:3000
