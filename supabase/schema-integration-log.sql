-- Integration Activity Log (judge-visible live sandbox outbox).
-- RLS ON, no policies: only the server (service role key) reads/writes.

create table if not exists public.integration_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  channel text not null check (channel in ('telegram', 'gmail', 'gcal', 'gdocs', 'gdrive')),
  action text not null check (char_length(action) between 1 and 80),
  status text not null check (status in ('sent', 'synced', 'failed', 'skipped')),
  target text check (target is null or char_length(target) <= 160),
  summary text not null check (char_length(summary) <= 240),
  external_url text check (external_url is null or external_url ~ '^https://')
);

create index if not exists integration_logs_created_at_idx
  on public.integration_logs (created_at desc);

alter table public.integration_logs enable row level security;
