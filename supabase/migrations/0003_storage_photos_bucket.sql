-- Public 'photos' storage bucket + policies.
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

create policy "public read photo objects" on storage.objects for select
  using (bucket_id = 'photos');

create policy "admin upload photo objects" on storage.objects for insert
  to authenticated with check (bucket_id = 'photos');

create policy "admin delete photo objects" on storage.objects for delete
  to authenticated using (bucket_id = 'photos');
