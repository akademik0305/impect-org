-- Impect admin: projects & publications
-- Run in Supabase SQL Editor, then create an admin user via Authentication > Users

-- Projects
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  description text not null default '',
  body text[] not null default '{}',
  highlights text[] not null default '{}',
  status text not null default 'planning'
    check (status in ('active', 'completed', 'planning')),
  start_date date not null,
  end_date date not null,
  region text not null default '',
  partner text not null default '',
  budget text not null default '',
  image text not null default '',
  category text not null default '',
  progress integer not null default 0
    check (progress >= 0 and progress <= 100),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Publications
create table if not exists public.publications (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  authors text[] not null default '{}',
  abstract text not null default '',
  body text[] not null default '{}',
  category text not null default '',
  date date not null,
  featured boolean not null default false,
  image text not null default '',
  pub_type text not null default 'report',
  download_url text not null default '',
  tags text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists projects_updated_at on public.projects;
create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists publications_updated_at on public.publications;
create trigger publications_updated_at
  before update on public.publications
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.projects enable row level security;
alter table public.publications enable row level security;

-- Public read (published only)
create policy "Public read published projects"
  on public.projects for select
  using (published = true);

create policy "Public read published publications"
  on public.publications for select
  using (published = true);

-- Authenticated admin full access
create policy "Admin all projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

create policy "Admin all publications"
  on public.publications for all
  to authenticated
  using (true)
  with check (true);

-- Storage bucket for images & PDFs (run separately if needed)
-- insert into storage.buckets (id, name, public) values ('media', 'media', true);
