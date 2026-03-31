# Setup DevOps

Configure Docker, CI/CD, and Vercel deployment for the project.

## Files to Create

### 1. Dockerfile — `web/Dockerfile`
```dockerfile
# === Development ===
FROM node:20-alpine AS dev
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# === Builder ===
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# === Production ===
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### 2. Docker Compose (dev) — `docker-compose.yml`
```yaml
services:
  web:
    build:
      context: ./web
      target: dev
    ports:
      - "3000:3000"
    volumes:
      - ./web:/app
      - /app/node_modules
      - /app/.next
    env_file:
      - ./web/.env.local
    depends_on:
      redis:
        condition: service_healthy
    extra_hosts:
      - "host.docker.internal:host-gateway"

  redis:
    image: redis:7.2-alpine
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5
    volumes:
      - redis-data:/data

volumes:
  redis-data:
```

### 3. Docker Compose (CI) — `docker-compose.test.yml`
```yaml
services:
  web:
    build:
      context: ./web
      target: dev
    command: sh -c "npm run lint && npm run test -- --watchAll=false --ci --coverage"
    env_file:
      - ./web/.env.local
    depends_on:
      redis:
        condition: service_healthy

  redis:
    image: redis:7.2-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5
```

### 4. GitHub Actions — `.github/workflows/web-test.yml`
```yaml
name: Web Tests
on:
  pull_request:
    branches: [main, develop]
    paths: ['web/**']
  push:
    branches: [main]
    paths: ['web/**']

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Cache Docker layers
        uses: actions/cache@v4
        with:
          path: /tmp/.buildx-cache
          key: ${{ runner.os }}-buildx-${{ hashFiles('web/package-lock.json', 'web/Dockerfile') }}
          restore-keys: ${{ runner.os }}-buildx-

      - name: Create env file
        run: cp .env.example web/.env.local

      - name: Run tests
        run: docker compose -f docker-compose.test.yml up --build --exit-code-from web
```

### 5. GitHub Actions — `.github/workflows/ios-build.yml` (when needed)
```yaml
name: iOS Build
on:
  pull_request:
    branches: [main]
    paths: ['ios/**']

jobs:
  build:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - name: Cache SPM
        uses: actions/cache@v4
        with:
          path: ~/Library/Caches/org.swift.swiftpm
          key: ${{ runner.os }}-spm-${{ hashFiles('ios/**/Package.resolved') }}
      - name: Build
        run: |
          cd ios
          xcodebuild -scheme App -sdk iphonesimulator -destination 'platform=iOS Simulator,name=iPhone 16'
```

### 6. GitHub Actions — `.github/workflows/android-build.yml` (when needed)
```yaml
name: Android Build
on:
  pull_request:
    branches: [main]
    paths: ['android/**']

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
      - name: Cache Gradle
        uses: actions/cache@v4
        with:
          path: |
            ~/.gradle/caches
            ~/.gradle/wrapper
          key: ${{ runner.os }}-gradle-${{ hashFiles('android/**/*.gradle*') }}
      - name: Build
        run: cd android && ./gradlew assembleDebug
      - uses: actions/upload-artifact@v4
        with:
          name: debug-apk
          path: android/app/build/outputs/apk/debug/*.apk
```

### 7. .dockerignore — `web/.dockerignore`
```
node_modules
.next
.git
*.md
```

### 8. .env.example
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
JWT_SECRET=
JWT_REFRESH_SECRET=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Vercel Deployment
1. Connect repo to Vercel
2. Set root directory to `web/`
3. Build command: `npm run build`
4. Add all env vars from `.env.example`
5. Auto-deploy on push to `main`

## Checklist
- [ ] Dockerfile with dev/builder/runner stages
- [ ] docker-compose.yml for local dev
- [ ] docker-compose.test.yml for CI
- [ ] GitHub Actions workflows
- [ ] .dockerignore
- [ ] .env.example
- [ ] Vercel project connected
