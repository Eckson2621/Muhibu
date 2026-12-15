create table if not exists public.router_active_sessions (
  router_id uuid not null references public.routers(id) on delete cascade,
  username text not null,
  address text,
  mac_address text,
  login_by text,
  uptime text,
  session_time_left text,
  server text,
  last_seen_at timestamptz not null default now(),
  primary key (router_id, username)
);

create index if not exists router_active_sessions_seen_idx
  on public.router_active_sessions (router_id, last_seen_at desc);

alter table public.router_active_sessions enable row level security;
