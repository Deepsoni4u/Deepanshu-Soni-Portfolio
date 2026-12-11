-- Deepanshu Soni Portfolio backend schema
create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
 id uuid primary key default gen_random_uuid(), name text not null, email text not null, phone text, plan text, message text not null, source text default 'contact_form', status text not null default 'new', created_at timestamptz not null default now()
);
create table if not exists public.project_finder_leads (
 id uuid primary key default gen_random_uuid(), project_type text not null, budget text not null, timeline text not null, brief text not null, details jsonb not null default '{}'::jsonb, status text not null default 'new', created_at timestamptz not null default now()
);
create table if not exists public.portfolio_content (
 id uuid primary key default gen_random_uuid(), kind text not null check (kind in ('project','service','pricing','certificate')), title text not null, payload jsonb not null default '{}'::jsonb, is_published boolean not null default true, sort_order int not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.analytics_events (
 id uuid primary key default gen_random_uuid(), event_name text not null default 'page_view', path text not null, referrer text, user_agent text, created_at timestamptz not null default now()
);
create index if not exists contact_submissions_created_at_idx on public.contact_submissions(created_at desc);
create index if not exists project_finder_leads_created_at_idx on public.project_finder_leads(created_at desc);
create index if not exists analytics_events_created_at_idx on public.analytics_events(created_at desc);
create index if not exists portfolio_content_kind_idx on public.portfolio_content(kind, sort_order);

alter table public.contact_submissions enable row level security;
alter table public.project_finder_leads enable row level security;
alter table public.portfolio_content enable row level security;
alter table public.analytics_events enable row level security;
-- Public browser access is intentionally denied. Server routes use the service-role key; never expose it in NEXT_PUBLIC variables.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-assets','portfolio-assets',true,10485760,array['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;
-- Storage upload is performed after authenticated admin login. Restrict uploads to the admin role.
create policy "Admin can upload portfolio assets" on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-assets' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "Public can read portfolio assets" on storage.objects for select to anon, authenticated
using (bucket_id = 'portfolio-assets');
create policy "Admin can delete portfolio assets" on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-assets' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
