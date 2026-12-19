-- A fresh active RouterOS snapshot resets the dormant clock; do not expire a currently online voucher.
CREATE OR REPLACE FUNCTION public.record_router_client_snapshot(p_router_id uuid, p_sessions jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare
  v_now timestamptz := now();
  v_upserted integer := 0;
  v_closed integer := 0;
  v_active integer := 0;
begin
  if jsonb_typeof(p_sessions) <> 'array' then raise exception 'p_sessions_must_be_array'; end if;
  insert into public.router_client_history
    (router_id, username, address, mac_address, login_by, server, counter_start_in, counter_start_out, counter_baseline_set, bytes_in, bytes_out, connected_at, last_seen_at, disconnected_at)
  select p_router_id, s.username, s.address, s.mac_address, s.login_by, s.server,
    greatest(coalesce(s.bytes_in,0),0), greatest(coalesce(s.bytes_out,0),0), true, 0, 0, v_now, v_now, null
  from jsonb_to_recordset(p_sessions) as s(username text,address text,mac_address text,login_by text,server text,uptime text,session_time_left text,bytes_in bigint,bytes_out bigint)
  on conflict (router_id,username) where disconnected_at is null do update set
    address=excluded.address, mac_address=excluded.mac_address, login_by=excluded.login_by, server=excluded.server,
    bytes_in=router_client_history.bytes_in + case when not router_client_history.counter_baseline_set then 0 when excluded.counter_start_in >= router_client_history.counter_start_in then excluded.counter_start_in-router_client_history.counter_start_in else excluded.counter_start_in end,
    bytes_out=router_client_history.bytes_out + case when not router_client_history.counter_baseline_set then 0 when excluded.counter_start_out >= router_client_history.counter_start_out then excluded.counter_start_out-router_client_history.counter_start_out else excluded.counter_start_out end,
    counter_start_in=excluded.counter_start_in, counter_start_out=excluded.counter_start_out, counter_baseline_set=true, last_seen_at=v_now;
  get diagnostics v_upserted=row_count;
  update public.router_client_history h set disconnected_at=v_now,last_seen_at=v_now
  where h.router_id=p_router_id and h.disconnected_at is null and not exists (select 1 from jsonb_to_recordset(p_sessions) as s(username text) where upper(s.username)=upper(h.username));
  get diagnostics v_closed=row_count;
  insert into public.router_active_sessions (router_id,username,address,mac_address,login_by,uptime,session_time_left,server,bytes_in,bytes_out,last_seen_at)
  select p_router_id,s.username,s.address,s.mac_address,s.login_by,s.uptime,s.session_time_left,s.server,h.bytes_in,h.bytes_out,v_now
  from jsonb_to_recordset(p_sessions) as s(username text,address text,mac_address text,login_by text,server text,uptime text,session_time_left text,bytes_in bigint,bytes_out bigint)
  join public.router_client_history h on h.router_id=p_router_id and h.username=s.username and h.disconnected_at is null
  on conflict (router_id,username) do update set address=excluded.address,mac_address=excluded.mac_address,login_by=excluded.login_by,uptime=excluded.uptime,session_time_left=excluded.session_time_left,server=excluded.server,bytes_in=excluded.bytes_in,bytes_out=excluded.bytes_out,last_seen_at=v_now;
  get diagnostics v_active=row_count;
  delete from public.router_active_sessions a where a.router_id=p_router_id and not exists (select 1 from jsonb_to_recordset(p_sessions) as s(username text) where upper(s.username)=upper(a.username));

  -- A current RouterOS entry proves a paused voucher has returned; reset the dormant timer.
  with resumed as (
    update public.voucher_sessions s
    set status = 'active',
        connected_at = v_now,
        last_seen_at = v_now,
        disconnected_at = null
    from public.vouchers v
    where s.voucher_id = v.id
      and s.router_id = p_router_id
      and s.status = 'paused'
      and coalesce(v.router_username, v.voucher_code) is not null
      and exists (
        select 1
        from jsonb_to_recordset(p_sessions) as active_item(username text)
        where upper(active_item.username) = upper(coalesce(v.router_username, v.voucher_code))
      )
    returning s.voucher_id
  )
  update public.vouchers v
  set is_currently_active = true
  where v.id in (select voucher_id from resumed);

  -- RouterOS snapshots are authoritative for detecting abrupt disconnects.
  -- Close a MUHIBU session only after a fresh authenticated active-user snapshot omits its voucher username.
  with ended as (
    select s.id, s.voucher_id, v.time_mode,
      greatest(0, extract(epoch from (v_now - s.last_seen_at))) as gap
    from public.voucher_sessions s
    join public.vouchers v on v.id = s.voucher_id
    where s.router_id = p_router_id
      and s.status = 'active'
      and coalesce(v.router_username, v.voucher_code) is not null
      and not exists (
        select 1
        from jsonb_to_recordset(p_sessions) as session_item(username text)
        where upper(session_item.username) = upper(coalesce(v.router_username, v.voucher_code))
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

  return jsonb_build_object('upserted',v_upserted,'closed',v_closed,'active',v_active,'synced_at',v_now);
end;
$function$
;

revoke all on function public.record_router_client_snapshot(uuid,jsonb) from public, anon, authenticated;
grant execute on function public.record_router_client_snapshot(uuid,jsonb) to service_role;

CREATE OR REPLACE FUNCTION public.eam_expire_dormant_vouchers()
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  v_now timestamptz := clock_timestamp();
  v_new_count integer := 0;
  v_legacy_count integer := 0;
begin
  with eligible as (
    select v.id, v.router_id
    from public.vouchers v
    join public.routers r on r.id = v.router_id
    where v.status in ('active','paused')
      and r.active_sync_at >= v_now - interval '2 minutes'
      and not exists (
        select 1 from public.voucher_sessions s
        where s.voucher_id = v.id and s.status = 'active'
      )
      and not exists (
        select 1 from public.router_active_sessions a
        where a.router_id = v.router_id
          and upper(a.username) = upper(coalesce(v.router_username, v.voucher_code))
          and a.last_seen_at >= v_now - interval '2 minutes'
      )
      and exists (
        select 1 from public.voucher_sessions s
        where s.voucher_id = v.id and s.status = 'paused'
      )
      and (
        select max(s.disconnected_at)
        from public.voucher_sessions s
        where s.voucher_id = v.id and s.disconnected_at is not null
      ) <= v_now - interval '72 hours'
    for update of v skip locked
  ), expired as (
    update public.vouchers v
    set status = 'expired', is_currently_active = false
    from eligible e
    where v.id = e.id
    returning v.id, v.router_id
  ), queued as (
    insert into public.router_commands (router_id, command_type, payload)
    select e.router_id, 'voucher_disable', jsonb_build_object('voucher_id', e.id)
    from expired e
    returning id
  )
  select count(*) into v_new_count from expired;

  with eligible as (
    select l.id, l.router_id
    from public.legacy_vouchers l
    join public.routers r on r.id = l.router_id
    where l.status in ('active','paused')
      and r.active_sync_at >= v_now - interval '2 minutes'
      and not exists (
        select 1 from public.router_active_sessions a
        where a.router_id = l.router_id and upper(a.username) = upper(l.username)
          and a.last_seen_at >= v_now - interval '2 minutes'
      )
      and not exists (
        select 1 from public.router_client_history h
        where h.router_id = l.router_id and upper(h.username) = upper(l.username)
          and h.disconnected_at is null
      )
      and (
        select max(h.disconnected_at)
        from public.router_client_history h
        where h.router_id = l.router_id and upper(h.username) = upper(l.username)
          and h.disconnected_at is not null
      ) <= v_now - interval '72 hours'
    for update of l skip locked
  ), expired as (
    update public.legacy_vouchers l
    set status = 'expired', is_currently_active = false, updated_at = v_now
    from eligible e
    where l.id = e.id
    returning l.id, l.router_id
  ), queued as (
    insert into public.router_commands (router_id, command_type, payload)
    select e.router_id, 'voucher_disable', jsonb_build_object('voucher_id', e.id)
    from expired e
    returning id
  )
  select count(*) into v_legacy_count from expired;

  return jsonb_build_object(
    'expired_new', v_new_count,
    'expired_legacy', v_legacy_count,
    'checked_at', v_now
  );
end;
$function$
;

revoke all on function public.eam_expire_dormant_vouchers() from public, anon, authenticated;
grant execute on function public.eam_expire_dormant_vouchers() to service_role;
