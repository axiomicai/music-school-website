-- Instrument write-ups for the public /instruments page, editable from the
-- admin. Previously this copy was hardcoded in the app, so the school could not
-- correct it without a developer — which defeats the point of the admin.
--
-- Rows are seeded, not created by the admin: the school teaches two instruments
-- and the admin edits their text. There is deliberately no "add instrument"
-- action, keeping the admin a fixed menu rather than an open CMS.

create table if not exists public.instruments (
  slug        text primary key,
  name        text not null,
  tagline     text not null default '',
  description text not null default '',
  history     text not null default '',
  image_path  text not null default '',
  sort_order  integer not null default 0,
  updated_at  timestamptz not null default now()
);

create trigger instruments_updated before update on public.instruments
  for each row execute function set_updated_at();

-- Seed the two instruments taught here. Text is intentionally left empty; the
-- app falls back to its bundled draft copy until an admin saves real copy.
insert into public.instruments (slug, name, tagline, image_path, sort_order)
values
  ('sitar', 'Sitar', 'The long-necked lute of Hindustani classical music', '/images/instruments/sitar-plate.webp', 0),
  ('sarod', 'Sarod', 'Fretless, resonant, and deeply vocal in character',  '/images/instruments/sarod-plate.webp', 1)
on conflict (slug) do nothing;

alter table public.instruments enable row level security;

-- Public read; writes only for authenticated admins (matches 0002 policies).
drop policy if exists "instruments public read" on public.instruments;
create policy "instruments public read"
  on public.instruments for select
  using (true);

drop policy if exists "instruments admin write" on public.instruments;
create policy "instruments admin write"
  on public.instruments for update
  to authenticated
  using (true) with check (true);
