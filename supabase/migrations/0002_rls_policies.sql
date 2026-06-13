-- RLS: public read on all content; writes restricted to authenticated admin.
alter table public.photos enable row level security;
alter table public.videos enable row level security;
alter table public.fees   enable row level security;
alter table public.events enable row level security;

-- Public read (anon + authenticated)
create policy "public read photos" on public.photos for select using (true);
create policy "public read videos" on public.videos for select using (true);
create policy "public read fees"   on public.fees   for select using (true);
create policy "public read events" on public.events for select using (true);

-- Authenticated writes (single-owner model: the only account is the owner)
create policy "admin write photos" on public.photos for all
  to authenticated using (true) with check (true);
create policy "admin write videos" on public.videos for all
  to authenticated using (true) with check (true);
create policy "admin update fees" on public.fees for update
  to authenticated using (true) with check (true);
create policy "admin write events" on public.events for all
  to authenticated using (true) with check (true);
