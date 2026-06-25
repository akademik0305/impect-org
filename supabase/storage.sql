-- Supabase Storage: media bucket (images + PDFs)
-- Run in SQL Editor after schema.sql

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

-- Public read
create policy "Public read media"
  on storage.objects for select
  using (bucket_id = 'media');

-- Authenticated upload / manage
create policy "Auth upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media');

create policy "Auth update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media');

create policy "Auth delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media');
