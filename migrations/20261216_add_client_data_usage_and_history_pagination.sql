-- Preserve per-session traffic counters and expose safe, paginated history.
alter table public.router_active_sessions
  add column if not exists bytes_in bigint not null default 0 check (bytes_in >= 0),
  add column if not exists bytes_out bigint not null default 0 check (bytes_out >= 0);

alter table public.router_client_history
  add column if not exists bytes_in bigint not null default 0 check (bytes_in >= 0),
  add column if not exists bytes_out bigint not null default 0 check (bytes_out >= 0);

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
    (router_id, username, address, mac_address, login_by, server,
     bytes_in, bytes_out, connected_at, last_seen_at, disconnected_at)
  select
    p_router_id, s.username, s.address, s.mac_address, s.login_by, s.server,
    greatest(coalesce(s.bytes_in, 0), 0), greatest(coalesce(s.bytes_out, 0), 0),
    v_now, v_now, null
  from jsonb_to_recordset(p_sessions) as s(
    username text, address text, mac_address text, login_by text, server text,
    bytes_in bigint, bytes_out bigint
  )
  on conflict (router_id, username) where disconnected_at is null
  do update set
    address = excluded.address,
    mac_address = excluded.mac_address,
    login_by = excluded.login_by,
    server = excluded.server,
    bytes_in = greatest(router_client_history.bytes_in, excluded.bytes_in),
    bytes_out = greatest(router_client_history.bytes_out, excluded.bytes_out),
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
