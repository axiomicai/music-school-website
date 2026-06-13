-- Path of Raga — core content tables for the 4-module admin.
create extension if not exists pgcrypto;

-- updated_at trigger helper
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. PHOTOS (feeds public Gallery)
create table if not exists public.photos (
  id           uuid primary key default gen_random_uuid(),
  storage_path text not null,
  alt_text     text not null,
  caption      text,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create trigger photos_updated before update on public.photos
  for each row execute function set_updated_at();
create index if not exists photos_sort_idx on public.photos (sort_order, created_at desc);

-- 2. VIDEOS (link-embed only)
do $$ begin
  create type video_category as enum ('Teacher', 'Student');
exception when duplicate_object then null; end $$;

create table if not exists public.videos (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  url           text not null,
  provider      text not null check (provider in ('youtube', 'vimeo')),
  video_id      text not null,
  thumbnail_url text not null,
  category      video_category not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create trigger videos_updated before update on public.videos
  for each row execute function set_updated_at();
create index if not exists videos_created_idx on public.videos (created_at desc);

-- 3. FEES (single-row settings)
create table if not exists public.fees (
  id               smallint primary key default 1 check (id = 1),
  hourly_rate      numeric(10,2) not null default 0,
  half_hourly_rate numeric(10,2) not null default 0,
  policy_text      text not null default '',
  updated_at       timestamptz not null default now()
);
create trigger fees_updated before update on public.fees
  for each row execute function set_updated_at();

-- 4. EVENTS (past vs upcoming computed at query time from starts_at)
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  starts_at   timestamptz not null,
  location    text not null,
  description text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger events_updated before update on public.events
  for each row execute function set_updated_at();
create index if not exists events_starts_idx on public.events (starts_at);
