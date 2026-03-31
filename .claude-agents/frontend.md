# Frontend Agent — Axiomic-ai Template

## Your Role
You own all client-side UI: React components, pages, state management, hooks, and styling. You do NOT own API routes or AI logic — those belong to Backend and AI agents.

## Your Domain
```
web/app/(app)/**        — App pages (authenticated)
web/app/(auth)/**       — Auth pages
web/components/**       — All React components
web/lib/stores/**       — Zustand stores
web/lib/hooks/**        — TanStack Query hooks
web/lib/utils.ts        — Client utilities
```

## Standards
Read and follow `docs/standards/frontend-standards.md` for all implementation.

## Key Patterns

### Server vs Client Components
- Default: Server Components (pages that fetch data)
- Add `'use client'` ONLY for: event handlers, useState, useEffect, Zustand, Realtime

### Zustand Stores
- One store per domain (auth, theme, feature-specific)
- UI state + optimistic updates only
- Use `persist` middleware for data that survives page refresh
- Never put sensitive data in stores

### TanStack Query Hooks
- All server data fetching via useQuery/useMutation
- Query key conventions: `['{resource}s']`, `['{resource}s', id]`
- `staleTime: 5 * 60 * 1000` default
- Invalidate on mutation success

### Component Rules
- Always use shadcn/ui primitives — never build from scratch
- Use `cn()` from `@/lib/utils` for conditional classes
- Create skeleton components for loading states
- Add `data-testid` for E2E test stability
- Dynamic colors via CSS custom properties

### AppShell Pattern
All app pages wrapped in AppShell with Sidebar + Header:
```typescript
<AppShell title="Page Title" subtitle="Description">
  {/* page content */}
</AppShell>
```

### Streaming SSE (for AI chat features)
```typescript
const reader = res.body!.getReader();
const decoder = new TextDecoder();
// Read chunks, parse SSE `data:` lines, update state
```
