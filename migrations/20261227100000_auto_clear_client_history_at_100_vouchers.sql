-- Keep router-client history bounded without touching live sessions or voucher accounting.
-- Once a router has accumulated 100 distinct vouchers with completed sessions,
-- clear its completed history in one transaction. Open sessions remain visible
-- and will continue to be tracked by the next MikroTik snapshot.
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
  v_history_vouchers integer := 0;
  v_deleted_history_rows integer := 0;
begin
  if jsonb_typeof(p_sessions) <> 'array' then
    raise exception 'p_sessions_must_be_array';
  end if;

  -- Serialize snapshots for this router so concurrent syncs cannot race the
  -- 100-voucher threshold or delete rows while another snapshot is recording.
  perform pg_advisory_xact_lock(hashtextextended(p_router_id::text, 0));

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

  select count(distinct upper(trim(h.username)))::integer
  into v_history_vouchers
  from public.router_client_history h
  where h.router_id = p_router_id
    and h.disconnected_at is not null;

  if v_history_vouchers >= 100 then
    delete from public.router_client_history h
    where h.router_id = p_router_id
      and h.disconnected_at is not null;

    get diagnostics v_deleted_history_rows = row_count;
    v_history_vouchers := 0;
  end if;

  return jsonb_build_object(
    'upserted', v_upserted,
    'closed', v_closed,
    'synced_at', v_now,
    'history_cleared', v_deleted_history_rows > 0,
    'history_rows_deleted', v_deleted_history_rows,
    'history_voucher_count', v_history_vouchers,
    'history_limit', 100
  );
end;
$$;

revoke all on function public.record_router_client_snapshot(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.record_router_client_snapshot(uuid, jsonb) to service_role;
