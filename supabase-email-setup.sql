create table if not exists public.lead_email_outbox (
  lead_id uuid primary key references public.leads (id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'sending', 'sent', 'failed')),
  last_error text,
  sent_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.lead_email_outbox enable row level security;
revoke all on public.lead_email_outbox from anon, authenticated;
grant all on public.lead_email_outbox to service_role;

create index if not exists lead_email_outbox_status_idx
  on public.lead_email_outbox (status);
