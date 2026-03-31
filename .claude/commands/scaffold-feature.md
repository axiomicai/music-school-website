# Scaffold Full Feature

Create a complete feature with API route, page, Zustand store, TanStack Query hook, and component. This is the most comprehensive scaffold — use it when building a new domain feature end-to-end.

## Input Required
- **Feature name** (e.g., "projects", "habits", "goals")
- **Data model** (fields and types)
- **UI requirements** (list view, detail view, form, etc.)

## Files to Create

### 1. Supabase Migration — `supabase/migrations/NNN_{feature}.sql`
```sql
-- Create table
CREATE TABLE IF NOT EXISTS {feature} (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- feature-specific columns
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE {feature} ENABLE ROW LEVEL SECURITY;

-- RLS policies — users can only access their own data
CREATE POLICY "{feature}_select" ON {feature} FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "{feature}_insert" ON {feature} FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "{feature}_update" ON {feature} FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "{feature}_delete" ON {feature} FOR DELETE USING (auth.uid() = user_id);

-- Updated_at trigger
CREATE TRIGGER set_{feature}_updated_at
  BEFORE UPDATE ON {feature}
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes
CREATE INDEX idx_{feature}_user_id ON {feature}(user_id);
```

### 2. API Route — `web/app/api/{feature}/route.ts`
Follow `/scaffold-api-route` pattern with GET (list) and POST (create).

### 3. API Route (dynamic) — `web/app/api/{feature}/[id]/route.ts`
GET single, PATCH update, DELETE.

### 4. Zustand Store — `web/lib/stores/{feature}Store.ts`
```typescript
import { create } from 'zustand';

interface {Feature}Store {
  selected{Feature}: {Feature} | null;
  setSelected: (item: {Feature} | null) => void;
  // UI-only state (loading indicators, modals, etc.)
}

export const use{Feature}Store = create<{Feature}Store>((set) => ({
  selected{Feature}: null,
  setSelected: (item) => set({ selected{Feature}: item }),
}));
```

### 5. TanStack Query Hook — `web/lib/hooks/use{Feature}.ts`
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function use{Feature}s() {
  return useQuery({
    queryKey: ['{feature}s'],
    queryFn: async () => {
      const res = await fetch('/api/{feature}');
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreate{Feature}() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Create{Feature}Input) => {
      const res = await fetch('/api/{feature}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create');
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['{feature}s'] }),
  });
}
```

### 6. Page — `web/app/(app)/{feature}/page.tsx`
```typescript
'use client';
import { use{Feature}s } from '@/lib/hooks/use{Feature}';
import { {Feature}Card } from '@/components/{feature}/{Feature}Card';
import { AppShell } from '@/components/layout/AppShell';

export default function {Feature}Page() {
  const { data, isLoading } = use{Feature}s();

  return (
    <AppShell title="{Feature}s" subtitle="Manage your {feature}s">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? <{Feature}Skeleton /> : data?.map(item => (
          <{Feature}Card key={item.id} {feature}={item} />
        ))}
      </div>
    </AppShell>
  );
}
```

### 7. Component — `web/components/{feature}/{Feature}Card.tsx`
```typescript
'use client';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function {Feature}Card({ {feature} }: { {feature}: {Feature} }) {
  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold">{/* title */}</h3>
        <Badge>{/* status */}</Badge>
      </CardHeader>
      <CardContent>
        {/* content */}
      </CardContent>
    </Card>
  );
}
```

## Checklist
- [ ] Migration created with RLS policies
- [ ] API routes (list, create, get, update, delete)
- [ ] Types added to `web/types/database.ts`
- [ ] Zustand store for UI state
- [ ] TanStack Query hook for data fetching
- [ ] Page component with loading states
- [ ] Feature component(s) using shadcn/ui
- [ ] Navigation link added to Sidebar
- [ ] Route protected in middleware.ts
