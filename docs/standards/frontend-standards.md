# Frontend Standards — Axiomic-ai Template
## Next.js App Router + React + TypeScript

## Architecture

- **UI Layer**: `web/app/` pages + `web/components/` — React, Zustand, TanStack Query
- **API Layer**: `web/app/api/` — Route Handlers (see backend-standards.md)

---

## Server vs Client Components

### Default: Server Components
Use for pages that fetch data without interactivity.

### Client Components (`'use client'`)
Add only when needed: event handlers, useState, useEffect, Zustand, Realtime subscriptions.

---

## Zustand Store Pattern

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FeatureStore {
  selectedItem: Item | null;
  setSelected: (item: Item | null) => void;
}

export const useFeatureStore = create<FeatureStore>()(
  persist(
    (set) => ({
      selectedItem: null,
      setSelected: (item) => set({ selectedItem: item }),
    }),
    { name: 'feature-storage', partialize: (s) => ({ selectedItem: s.selectedItem }) }
  )
);
```

**Rules:**
- One store per domain
- UI state + optimistic updates only
- Use TanStack Query for server data; sync to Zustand for cross-component access
- Never store sensitive data

---

## TanStack Query Pattern

```typescript
export function useItems() {
  return useQuery<Item[]>({
    queryKey: ['items'],
    queryFn: async () => {
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateInput) => {
      const res = await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['items'] }),
  });
}
```

**Query key conventions:** `['resource']`, `['resource', id]`, `['resource', 'filter', value]`

---

## Component Conventions

### shadcn/ui Primitives
Always use shadcn components as building blocks:
```typescript
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
```

### Class Merging
```typescript
import { cn } from '@/lib/utils';
<div className={cn('rounded-lg p-4', isActive && 'border-primary bg-primary/5')} />
```

### Dynamic Colors
```typescript
<div style={{ '--color': item.color } as React.CSSProperties}
     className="border-l-4 border-[var(--color)]" />
```

### Loading States
Create skeleton components for every data-driven component.

### E2E Stability
Add `data-testid` to all interactive elements.

---

## Streaming SSE (AI Chat)

```typescript
const reader = res.body!.getReader();
const decoder = new TextDecoder();
let buffer = '';

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  buffer += decoder.decode(value);
  const lines = buffer.split('\n\n');
  buffer = lines.pop() ?? '';
  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const data = line.slice(6);
      if (data === '[DONE]') return;
      const { text } = JSON.parse(data);
      setStreamingText(prev => prev + text);
    }
  }
}
```

---

## Providers Pattern

```typescript
<QueryClientProvider client={queryClient}>
  <ThemeProvider>
    <ToastProvider>
      <SupabaseAuthSync />
      {children}
    </ToastProvider>
  </ThemeProvider>
</QueryClientProvider>
```

---

## Responsive Design
- Mobile-first with Tailwind breakpoints
- Sidebar hidden on mobile, shown via Sheet
- Touch-friendly targets (min 44px)

---

## Testing
```typescript
import { render, screen } from '@testing-library/react';
test('renders component', () => {
  render(<Component prop={mockData} />);
  expect(screen.getByText('expected')).toBeInTheDocument();
});
```
