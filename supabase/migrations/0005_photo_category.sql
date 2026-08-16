-- Photos gain a category so the public site can tell student pictures from
-- event pictures. Before this, /gallery rendered every photo in one grid; the
-- new IA needs a student montage (/students) and a hero carousel (/) drawing
-- from distinct sets.
--
-- Safe to apply to an existing table: the column is NOT NULL with a 'General'
-- default, so any rows already present stay valid and simply render nowhere
-- until an admin assigns them.

do $$ begin
  create type photo_category as enum ('Student', 'Event', 'General');
exception when duplicate_object then null; end $$;

alter table public.photos
  add column if not exists category photo_category not null default 'General';

-- Public pages filter by category then order by sort_order, matching getPhotos().
create index if not exists photos_category_sort_idx
  on public.photos (category, sort_order, created_at desc);
