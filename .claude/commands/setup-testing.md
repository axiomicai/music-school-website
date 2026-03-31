# Setup Testing

Configure Jest for unit tests and Playwright for E2E tests.

## Jest Setup

### 1. Install Dependencies
```bash
cd web
npm install -D jest @types/jest ts-jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### 2. Jest Config — `web/jest.config.js`
```javascript
/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: 'tsconfig.json' }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(jose|@upstash|uncrypto|zod)/)',
  ],
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
  setupFilesAfterSetup: ['<rootDir>/jest.setup.ts'],
};
```

### 3. Jest Setup — `web/jest.setup.ts`
```typescript
import '@testing-library/jest-dom';
```

### 4. Package.json Scripts
```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

## API Route Test Pattern

```typescript
// web/app/api/__tests__/{resource}.test.ts
import { GET, POST } from '@/app/api/{resource}/route';
import { NextRequest } from 'next/server';

// Mock auth
jest.mock('@/lib/auth', () => ({
  verifyJWT: jest.fn(),
}));

// Mock Supabase
jest.mock('@/lib/supabase', () => ({
  createServerClient: jest.fn(),
}));

import { verifyJWT } from '@/lib/auth';
import { createServerClient } from '@/lib/supabase';

const mockUser = { sub: 'user-123', email: 'test@test.com' };

function mockRequest(url: string, options?: RequestInit) {
  return new NextRequest(`http://localhost${url}`, options);
}

describe('GET /api/{resource}', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 401 for unauthenticated request', async () => {
    (verifyJWT as jest.Mock).mockResolvedValue(null);
    const res = await GET(mockRequest('/api/{resource}'));
    expect(res.status).toBe(401);
  });

  it('returns data for authenticated request', async () => {
    (verifyJWT as jest.Mock).mockResolvedValue(mockUser);
    (createServerClient as jest.Mock).mockResolvedValue({
      from: () => ({
        select: () => ({
          eq: () => ({
            order: () => ({ data: [{ id: '1' }], error: null }),
          }),
        }),
      }),
    });

    const res = await GET(mockRequest('/api/{resource}'));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toHaveLength(1);
  });
});
```

## Playwright E2E Setup

### 1. Install
```bash
npm install -D @playwright/test
npx playwright install
```

### 2. Config — `playwright.config.ts`
```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### 3. E2E Test Pattern
```typescript
// tests/{feature}.spec.ts
import { test, expect } from '@playwright/test';

test.describe('{Feature}', () => {
  test.beforeEach(async ({ page }) => {
    // Login or setup
    await page.goto('/login');
    // ... auth steps
  });

  test('displays {feature} list', async ({ page }) => {
    await page.goto('/{feature}');
    await expect(page.locator('[data-testid="{feature}-list"]')).toBeVisible();
  });

  test('creates new {feature}', async ({ page }) => {
    await page.goto('/{feature}');
    await page.click('[data-testid="create-{feature}"]');
    await page.fill('[data-testid="{feature}-name"]', 'Test Item');
    await page.click('[data-testid="submit"]');
    await expect(page.locator('text=Test Item')).toBeVisible();
  });
});
```

## Testing Rules
- Add `data-testid` to all interactive elements
- Mock external services (Supabase, Claude, Redis) in unit tests
- Use real auth tokens from `jose` in API route tests
- E2E tests run against dev server
- Test both happy path and error cases
- 80% coverage target for API routes

## Checklist
- [ ] Jest configured with ts-jest
- [ ] Module aliases working in tests
- [ ] API route test helpers created
- [ ] Playwright installed and configured
- [ ] E2E test structure created
- [ ] CI workflow runs tests in Docker
