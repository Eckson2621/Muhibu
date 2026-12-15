create table if not exists public.router_client_history (
  id uuid primary key default gen_random_uuid(),
  router_id uuid not null references public.routers(id) on delete cascade,
  username text not null,
  address text,
  mac_address text,
  login_by text,
  server text,
  connected_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  disconnected_at timestamptz
);

create unique index if not exists router_client_history_one_open_session_idx
  on public.router_client_history (router_id, username)
  where disconnected_at is null;

create index if not exists router_client_history_router_connected_idx
  on public.router_client_history (router_id, connected_at desc);

alter table public.router_client_history enable row level security;

create or replace function public.record_router_client_snapshot(p_router_id uuid, p_sessions jsonb)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_now timestamptz := now();
  v_upserted integer := 0;
  v_closed integer := 0;
begin
  if jsonb_typeof(p_sessions) <> 'array' then
    raise exception 'p_sessions_must_be_array';
  end if;

  insert into public.router_client_history
    (router_id, username, address, mac_address, login_by, server, connected_at, last_seen_at, disconnected_at)
  select p_router_id, s.username, s.address, s.mac_address, s.login_by, s.server, v_now, v_now, null
  from jsonb_to_recordset(p_sessions) as s(
    username text, address text, mac_address text, login_by text, server text
  )
  on conflict (router_id, username) where disconnected_at is null
  do update set
    address = excluded.address,
    mac_address = excluded.mac_address,
    login_by = excluded.login_by,
    server = excluded.server,
    last_seen_at = v_now;

  get diagnostics v_upserted = row_count;

  update public.router_client_history h
  set disconnected_at = v_now, last_seen_at = v_now
  where h.router_id = p_router_id
    and h.disconnected_at is null
    and not exists (
      select 1
      from jsonb_to_recordset(p_sessions) as s(username text)
      where upper(s.username) = upper(h.username)
    );

  get diagnostics v_closed = row_count;
  return jsonb_build_object('upserted', v_upserted, 'closed', v_closed, 'synced_at', v_now);
end;
$$;

revoke all on function public.record_router_client_snapshot(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.record_router_client_snapshot(uuid, jsonb) to service_role;
