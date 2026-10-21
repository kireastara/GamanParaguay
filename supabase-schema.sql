create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 5 and 40),
  country text not null check (char_length(country) between 2 and 100),
  interest text not null check (char_length(interest) between 2 and 120),
  budget text not null check (char_length(budget) between 2 and 80),
  timeline text not null check (char_length(timeline) between 2 and 100),
  details text check (details is null or char_length(details) <= 2000),
  consent_at timestamptz not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'follow_up', 'converted', 'closed'))
);

create table if not exists public.lead_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.leads enable row level security;
alter table public.lead_admins enable row level security;

revoke all on public.leads from anon, authenticated;
grant insert (full_name, email, phone, country, interest, budget, timeline, details, consent_at)
  on public.leads to anon, authenticated;
grant select, update on public.leads to authenticated;
revoke all on public.lead_admins from anon, authenticated;
grant select on public.lead_admins to authenticated;

drop policy if exists "Public can submit new leads" on public.leads;
create policy "Public can submit new leads"
  on public.leads for insert to anon, authenticated
  with check (status = 'new');

drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
  on public.leads for select to authenticated
  using (exists (
    select 1 from public.lead_admins
    where lead_admins.user_id = (select auth.uid())
  ));

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
  on public.leads for update to authenticated
  using (exists (
    select 1 from public.lead_admins
    where lead_admins.user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.lead_admins
    where lead_admins.user_id = (select auth.uid())
  ));

drop policy if exists "Admins can verify own access" on public.lead_admins;
create policy "Admins can verify own access"
  on public.lead_admins for select to authenticated
  using (user_id = (select auth.uid()));

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
