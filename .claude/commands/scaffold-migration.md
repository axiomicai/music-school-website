# Scaffold Supabase Migration

Create a new Supabase migration file with proper RLS policies and indexes.

## Input Required
- **Table name** (snake_case, plural)
- **Columns** with types
- **Foreign keys** (if any)
- **Enums** (if any)

## Instructions

### 1. Determine migration number
Look at existing files in `supabase/migrations/` and increment the number.

### 2. Create migration file
`supabase/migrations/NNN_{description}.sql`

### Template

```sql
-- Migration: {description}
-- Created: {date}

-- Enums (if needed)
DO $$ BEGIN
  CREATE TYPE {enum_name} AS ENUM ('value1', 'value2', 'value3');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- Table
CREATE TABLE IF NOT EXISTS {table_name} (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- columns here
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE {table_name} ENABLE ROW LEVEL SECURITY;

-- RLS Policies (ALWAYS use auth.uid(), never current_user)
CREATE POLICY "{table_name}_select" ON {table_name}
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "{table_name}_insert" ON {table_name}
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "{table_name}_update" ON {table_name}
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "{table_name}_delete" ON {table_name}
  FOR DELETE USING (auth.uid() = user_id);

-- Updated_at trigger
CREATE TRIGGER set_{table_name}_updated_at
  BEFORE UPDATE ON {table_name}
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes (always index user_id + frequently filtered columns)
CREATE INDEX idx_{table_name}_user_id ON {table_name}(user_id);
-- Add more indexes for common query patterns
```

## Rules
- NEVER modify existing migration files — always create new ones
- ALWAYS use `auth.uid()` in RLS policies (not `current_user`)
- ALWAYS add `user_id` foreign key to `auth.users(id)` with CASCADE delete
- ALWAYS enable RLS on every table
- ALWAYS add `created_at` and `updated_at` timestamps
- Use `gen_random_uuid()` for primary keys
- Use enums for constrained string fields
- Add indexes on `user_id` and any column used in WHERE/ORDER BY
- Use `IF NOT EXISTS` / `DO $$ ... EXCEPTION` for idempotency
- After creating migration, update `web/types/database.ts` with new types
