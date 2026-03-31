# Scaffold Component

Create a new React component following Axiomic-ai frontend standards.

## Input Required
- **Component name** (PascalCase)
- **Feature area** (e.g., "projects", "dashboard")
- **Type**: display card, form, list, modal, page section
- **Interactive?** (needs 'use client'?)

## Template

### Display Component
```typescript
'use client';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface {Component}Props {
  // typed props
  className?: string;
}

export function {Component}({ className, ...props }: {Component}Props) {
  return (
    <Card className={cn('', className)}>
      <CardHeader>
        <h3 className="font-semibold text-sm">{/* title */}</h3>
      </CardHeader>
      <CardContent>
        {/* content */}
      </CardContent>
    </Card>
  );
}
```

### Form Component
```typescript
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface {Component}FormProps {
  onSubmit: (data: FormData) => Promise<void>;
  initialData?: Partial<FormData>;
}

export function {Component}Form({ onSubmit, initialData }: {Component}FormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // collect form data, call onSubmit
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* form fields */}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </Button>
    </form>
  );
}
```

### Skeleton Component (Loading State)
```typescript
import { Card, CardHeader, CardContent } from '@/components/ui/card';

export function {Component}Skeleton() {
  return (
    <Card>
      <CardHeader>
        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="h-3 w-full bg-muted animate-pulse rounded" />
          <div className="h-3 w-2/3 bg-muted animate-pulse rounded" />
        </div>
      </CardContent>
    </Card>
  );
}
```

## Rules
- Use `'use client'` ONLY when needed (event handlers, hooks, state)
- Always use shadcn/ui primitives — never build from scratch
- Use `cn()` from `@/lib/utils` for conditional classes
- Dynamic colors via CSS custom properties: `style={{ '--color': value }}`
- Add `data-testid` attributes for E2E test stability
- Create matching skeleton component for loading states
- Place in `web/components/{feature}/` directory
