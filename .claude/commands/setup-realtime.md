# Setup Realtime Sync

Configure Supabase Realtime for cross-device sync and RealtimeBus for instant in-app updates.

## Architecture

```
Same-tab updates:  Component → RealtimeBus.emit() → Listening components
Cross-device sync:  DB write → Supabase Realtime → TanStack Query invalidation → UI refetch
```

## Files to Create

### 1. RealtimeBus — `web/lib/realtime-bus.ts`
```typescript
type Listener = (payload: any) => void;

class RealtimeBus {
  private listeners = new Map<string, Set<Listener>>();

  on(channel: string, listener: Listener): () => void {
    if (!this.listeners.has(channel)) {
      this.listeners.set(channel, new Set());
    }
    this.listeners.get(channel)!.add(listener);

    // Return unsubscribe function
    return () => {
      this.listeners.get(channel)?.delete(listener);
    };
  }

  emit(channel: string, payload: any) {
    this.listeners.get(channel)?.forEach(listener => listener(payload));
  }
}

// Singleton on browser, fresh per request on server
let bus: RealtimeBus | undefined;

export function getRealtimeBus(): RealtimeBus {
  if (typeof window === 'undefined') return new RealtimeBus();
  if (!bus) bus = new RealtimeBus();
  return bus;
}
```

### 2. Realtime Hook — `web/lib/hooks/useRealtime.ts`
```typescript
'use client';
import { useEffect } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase-browser';
import { useQueryClient } from '@tanstack/react-query';
import { getRealtimeBus } from '@/lib/realtime-bus';

interface RealtimeOptions {
  table: string;
  filter?: { column: string; value: string };
  queryKeys: string[][];  // TanStack Query keys to invalidate
  userId: string;
  onEvent?: (event: any) => void;
}

export function useRealtimeSubscription({
  table,
  filter,
  queryKeys,
  userId,
  onEvent,
}: RealtimeOptions) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();

    // 1. Supabase Realtime (cross-device)
    const channelName = filter
      ? `${table}:${filter.value}`
      : `${table}:${userId}`;

    const channel = supabase
      .channel(channelName)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table,
        filter: filter
          ? `${filter.column}=eq.${filter.value}`
          : `user_id=eq.${userId}`,
      }, (payload) => {
        queryKeys.forEach(key => queryClient.invalidateQueries({ queryKey: key }));
        onEvent?.(payload);
      })
      .subscribe();

    // 2. RealtimeBus (same-tab instant updates)
    const bus = getRealtimeBus();
    const unsubscribe = bus.on(channelName, (payload) => {
      queryKeys.forEach(key => queryClient.invalidateQueries({ queryKey: key }));
      onEvent?.(payload);
    });

    return () => {
      supabase.removeChannel(channel);
      unsubscribe();
    };
  }, [table, filter?.column, filter?.value, userId, queryClient]);
}
```

### 3. Usage in Components
```typescript
'use client';
import { useRealtimeSubscription } from '@/lib/hooks/useRealtime';
import { useAuthStore } from '@/lib/stores/authStore';

export function {Feature}List() {
  const user = useAuthStore(s => s.user);

  useRealtimeSubscription({
    table: '{feature}s',
    queryKeys: [['{feature}s']],
    userId: user?.id ?? '',
  });

  // ... rest of component
}
```

### 4. Emit Local Updates (after mutations)
```typescript
import { getRealtimeBus } from '@/lib/realtime-bus';

// In mutation onSuccess:
const bus = getRealtimeBus();
bus.emit(`{table}:${userId}`, { type: 'INSERT', new: data });
```

## Supabase Dashboard Setup
1. Go to Database → Replication
2. Enable Realtime on tables that need cross-device sync
3. Only enable on tables with frequent updates (e.g., tasks, not users)

## Rules
- Use RealtimeBus for instant same-tab feedback (no network round-trip)
- Use Supabase Realtime for cross-device sync
- Always invalidate TanStack Query keys on realtime events
- Scope Realtime channels by user_id to prevent data leaks
- Unsubscribe in useEffect cleanup
- Don't over-subscribe — only tables that change frequently

## Checklist
- [ ] RealtimeBus singleton created
- [ ] useRealtimeSubscription hook created
- [ ] Supabase Realtime enabled on relevant tables
- [ ] Components using realtime for live updates
- [ ] Proper cleanup on unmount
