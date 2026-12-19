-- Let authoritative RouterOS snapshots close abrupt sessions and let the same device resume safely.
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
        from jsonb_to_recordset(p_sessions) as current_user(username text)
        where upper(current_user.username) = upper(coalesce(v.router_username, v.voucher_code))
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
$$;

revoke all on function public.record_router_client_snapshot(uuid,jsonb) from public, anon, authenticated;
grant execute on function public.record_router_client_snapshot(uuid,jsonb) to service_role;

CREATE OR REPLACE FUNCTION public.eam_voucher_heartbeat(p_session_id uuid, p_device_token_hash_hex text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  s public.voucher_sessions%rowtype;
  v public.vouchers%rowtype;
  v_hash bytea;
  v_now timestamptz := clock_timestamp();
  v_gap numeric;
  v_delta bigint := 0;
  v_used bigint;
begin
  if p_session_id is null or p_device_token_hash_hex !~ '^[0-9a-fA-F]{64}$' then
    return jsonb_build_object('ok',false,'error','invalid_session');
  end if;
  v_hash := decode(lower(p_device_token_hash_hex),'hex');

  select * into s from public.voucher_sessions
  where id=p_session_id and device_token_hash=v_hash
  for update;
  if not found or s.status not in ('active','paused') then
    return jsonb_build_object('ok',false,'error','session_not_active');
  end if;

  select * into v from public.vouchers where id=s.voucher_id for update;
  if not found or v.status in ('revoked','expired','exhausted') then
    update public.voucher_sessions set status='closed',disconnected_at=v_now where id=s.id;
    return jsonb_build_object('ok',false,'error','voucher_not_active');
  end if;

  if v.expires_at is not null and v.expires_at <= v_now then
    update public.vouchers set status='expired' where id=v.id;
    update public.voucher_sessions set status='closed',disconnected_at=v_now where id=s.id;
    return jsonb_build_object('ok',false,'error','voucher_expired');
  end if;

  if s.status = 'paused' then
    if coalesce(v.router_username, v.voucher_code) is null
       or not exists (
         select 1 from public.router_active_sessions a
         where a.router_id = s.router_id
           and upper(a.username) = upper(coalesce(v.router_username, v.voucher_code))
           and a.last_seen_at >= v_now - interval '90 seconds'
       ) then
      return jsonb_build_object('ok',false,'error','session_paused','status','paused');
    end if;
    update public.voucher_sessions
      set status='active', connected_at=v_now, last_seen_at=v_now, disconnected_at=null
      where id=s.id returning * into s;
  end if;

  v_gap := greatest(0,extract(epoch from (v_now-s.last_seen_at)));
  if v_gap > 90 then
    update public.voucher_sessions set status='paused',disconnected_at=v_now,last_seen_at=v_now where id=s.id;
    return jsonb_build_object('ok',false,'error','session_timed_out','status','paused');
  end if;

  if v.time_mode='uptime' then
    v_delta := least(45,ceil(v_gap)::bigint);
    update public.voucher_sessions
      set used_seconds=used_seconds+v_delta,last_seen_at=v_now
      where id=s.id returning * into s;
    select coalesce(sum(used_seconds),0) into v_used
      from public.voucher_sessions where voucher_id=v.id;
    if v_used >= coalesce(v.included_seconds,0) then
      update public.voucher_sessions set status='closed',disconnected_at=v_now where id=s.id;
      update public.vouchers set status='exhausted' where id=v.id;
      return jsonb_build_object('ok',false,'error','voucher_time_exhausted','used_seconds',v_used);
    end if;
    return jsonb_build_object('ok',true,'status','active','remaining_seconds',greatest(0,v.included_seconds-v_used),'expires_at',v.expires_at);
  end if;

  update public.voucher_sessions set last_seen_at=v_now where id=s.id;
  return jsonb_build_object('ok',true,'status','active','expires_at',v.expires_at);
end;
$function$


;

revoke all on function public.eam_voucher_heartbeat(uuid,text) from public, anon, authenticated;
grant execute on function public.eam_voucher_heartbeat(uuid,text) to service_role;
