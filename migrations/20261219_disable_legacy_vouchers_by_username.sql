-- Legacy RouterOS vouchers may not carry MUHIBU UUID comments; include the original username for disable fallback.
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
  ), closed_sessions as (
    update public.voucher_sessions s
    set status = 'closed'
    from expired e
    where s.voucher_id = e.id and s.status = 'paused'
    returning s.id
  ), queued as (
    insert into public.router_commands (router_id, command_type, payload)
    select e.router_id, 'voucher_disable', jsonb_build_object('voucher_id', e.id)
    from expired e
    returning id
  )
  select count(*) into v_new_count from expired;

  with eligible as (
    select l.id, l.router_id, l.username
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
    returning l.id, l.router_id, l.username
  ), queued as (
    insert into public.router_commands (router_id, command_type, payload)
    select e.router_id, 'voucher_disable', jsonb_build_object('voucher_id', e.id, 'username', e.username)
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
