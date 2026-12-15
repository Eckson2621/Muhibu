alter table public.vouchers
  add column if not exists used_seconds bigint not null default 0 check (used_seconds >= 0),
  add column if not exists active_session_uptime_seconds bigint not null default 0 check (active_session_uptime_seconds >= 0),
  add column if not exists is_currently_active boolean not null default false,
  add column if not exists last_router_sync_at timestamptz,
  add column if not exists router_username text;

create index if not exists vouchers_router_usage_sync_idx
  on public.vouchers (router_id, last_router_sync_at desc);
