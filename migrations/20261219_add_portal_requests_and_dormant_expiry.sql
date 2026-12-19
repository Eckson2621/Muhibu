-- Durable captive-portal payment requests and 72-hour dormant voucher expiry.
create table if not exists public.captive_portal_requests (
  id uuid primary key default gen_random_uuid(),
  router_id uuid not null references public.routers(id) on delete cascade,
  package_id uuid not null references public.voucher_packages(id),
  request_token_hash text not null check (request_token_hash ~ '^[0-9a-f]{64}$'),
  payment_phone text not null check (length(btrim(payment_phone)) between 7 and 24),
  status text not null default 'pending' check (status in ('pending','fulfilled','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (router_id, request_token_hash)
);

create index if not exists captive_portal_requests_pending_idx
  on public.captive_portal_requests (status, created_at desc);
create index if not exists captive_portal_requests_router_idx
  on public.captive_portal_requests (router_id, created_at desc);

alter table public.captive_portal_requests enable row level security;
revoke all on public.captive_portal_requests from public, anon, authenticated;
grant all on public.captive_portal_requests to service_role;

create or replace function public.eam_expire_dormant_vouchers()
returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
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
$$;

revoke all on function public.eam_expire_dormant_vouchers() from public, anon, authenticated;
grant execute on function public.eam_expire_dormant_vouchers() to service_role;
