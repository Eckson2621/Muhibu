-- Restore the full RouterOS active-session snapshot pipeline.
-- The live function had been replaced by a history-retention variant that stopped
-- writing router_active_sessions and pausing voucher_sessions. Keep the existing
-- 100-disconnected-voucher history cap while restoring those required side effects.
create or replace function public.record_router_client_snapshot(p_router_id uuid, p_sessions jsonb)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $function$
declare
  v_now timestamptz := clock_timestamp();
  v_upserted integer := 0;
  v_closed integer := 0;
  v_active integer := 0;
  v_paused integer := 0;
  v_history_vouchers integer := 0;
  v_deleted_history_rows integer := 0;
begin
  if jsonb_typeof(p_sessions) <> 'array' then
    raise exception 'p_sessions_must_be_array';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_router_id::text, 0));

  insert into public.router_client_history
    (router_id, username, address, mac_address, login_by, server,
     counter_start_in, counter_start_out, counter_baseline_set,
     bytes_in, bytes_out, connected_at, last_seen_at, disconnected_at)
  select
    p_router_id, s.username, s.address, s.mac_address, s.login_by, s.server,
    greatest(coalesce(s.bytes_in, 0), 0), greatest(coalesce(s.bytes_out, 0), 0), true,
    0, 0, v_now, v_now, null
  from jsonb_to_recordset(p_sessions) as s(
    username text, address text, mac_address text, login_by text, server text,
    uptime text, session_time_left text, bytes_in bigint, bytes_out bigint
  )
  on conflict (router_id, username) where disconnected_at is null
  do update set
    address = excluded.address,
    mac_address = excluded.mac_address,
    login_by = excluded.login_by,
    server = excluded.server,
    bytes_in = router_client_history.bytes_in + case
      when not router_client_history.counter_baseline_set then 0
      when excluded.counter_start_in >= router_client_history.counter_start_in
        then excluded.counter_start_in - router_client_history.counter_start_in
      else excluded.counter_start_in
    end,
    bytes_out = router_client_history.bytes_out + case
      when not router_client_history.counter_baseline_set then 0
      when excluded.counter_start_out >= router_client_history.counter_start_out
        then excluded.counter_start_out - router_client_history.counter_start_out
      else excluded.counter_start_out
    end,
    counter_start_in = excluded.counter_start_in,
    counter_start_out = excluded.counter_start_out,
    counter_baseline_set = true,
    last_seen_at = v_now;

  get diagnostics v_upserted = row_count;

  update public.router_client_history h
  set disconnected_at = v_now, last_seen_at = v_now
  where h.router_id = p_router_id
    and h.disconnected_at is null
    and not exists (
      select 1 from jsonb_to_recordset(p_sessions) as s(username text)
      where upper(s.username) = upper(h.username)
    );

  get diagnostics v_closed = row_count;

  insert into public.router_active_sessions
    (router_id, username, address, mac_address, login_by, uptime,
     session_time_left, server, bytes_in, bytes_out, last_seen_at)
  select
    p_router_id, s.username, s.address, s.mac_address, s.login_by,
    s.uptime, s.session_time_left, s.server, h.bytes_in, h.bytes_out, v_now
  from jsonb_to_recordset(p_sessions) as s(
    username text, address text, mac_address text, login_by text, server text,
    uptime text, session_time_left text, bytes_in bigint, bytes_out bigint
  )
  join public.router_client_history h
    on h.router_id = p_router_id
   and upper(h.username) = upper(s.username)
   and h.disconnected_at is null
  on conflict (router_id, username)
  do update set
    address = excluded.address,
    mac_address = excluded.mac_address,
    login_by = excluded.login_by,
    uptime = excluded.uptime,
    session_time_left = excluded.session_time_left,
    server = excluded.server,
    bytes_in = excluded.bytes_in,
    bytes_out = excluded.bytes_out,
    last_seen_at = v_now;

  get diagnostics v_active = row_count;

  delete from public.router_active_sessions a
  where a.router_id = p_router_id
    and not exists (
      select 1 from jsonb_to_recordset(p_sessions) as s(username text)
      where upper(s.username) = upper(a.username)
    );

  with ended as (
    select s.id, s.voucher_id, v.time_mode,
      greatest(0, extract(epoch from (v_now - s.last_seen_at))) as gap
    from public.voucher_sessions s
    join public.vouchers v on v.id = s.voucher_id
    where s.router_id = p_router_id
      and s.status = 'active'
      and coalesce(v.router_username, v.voucher_code) is not null
      and not exists (
        select 1 from jsonb_to_recordset(p_sessions) as item(username text)
        where upper(item.username) = upper(coalesce(v.router_username, v.voucher_code))
      )
    for update of s
  ), paused as (
    update public.voucher_sessions s
    set used_seconds = s.used_seconds + case
          when ended.time_mode = 'uptime' and ended.gap <= 90
            then least(45, ceil(ended.gap)::bigint)
          else 0
        end,
        status = 'paused',
        disconnected_at = v_now,
        last_seen_at = v_now
    from ended
    where s.id = ended.id
    returning s.voucher_id
  )
  update public.vouchers v
  set is_currently_active = false
  where v.id in (select voucher_id from paused);

  get diagnostics v_paused = row_count;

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
    'active', v_active,
    'paused_voucher_sessions', v_paused,
    'synced_at', v_now,
    'history_cleared', v_deleted_history_rows > 0,
    'history_rows_deleted', v_deleted_history_rows,
    'history_voucher_count', v_history_vouchers,
    'history_limit', 100
  );
end;
$function$;

revoke all on function public.record_router_client_snapshot(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.record_router_client_snapshot(uuid, jsonb) to service_role;
