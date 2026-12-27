-- Assign an unused, router-synchronized voucher to one captive-portal request atomically.
alter table public.captive_portal_requests
  add column if not exists assigned_voucher_id uuid
  references public.vouchers(id) on delete restrict;

create unique index if not exists captive_portal_requests_assigned_voucher_uidx
  on public.captive_portal_requests (assigned_voucher_id)
  where assigned_voucher_id is not null;

create or replace function public.eam_assign_portal_voucher(
  p_request_id uuid,
  p_voucher_id uuid
)
returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  v_request public.captive_portal_requests%rowtype;
  v_voucher public.vouchers%rowtype;
begin
  select * into v_request
  from public.captive_portal_requests
  where id = p_request_id and status = 'pending' and assigned_voucher_id is null
  for update;

  if not found then
    raise exception 'portal_request_not_pending' using errcode = 'P0002';
  end if;

  select * into v_voucher
  from public.vouchers
  where id = p_voucher_id
    and router_id = v_request.router_id
    and package_id = v_request.package_id
    and status = 'unused'
    and sold_at is null
    and last_router_sync_at is not null
  for update;

  if not found then
    raise exception 'voucher_not_available_for_portal' using errcode = 'P0002';
  end if;

  update public.vouchers
  set sold_at = clock_timestamp()
  where id = v_voucher.id;

  update public.captive_portal_requests
  set assigned_voucher_id = v_voucher.id,
      status = 'fulfilled',
      updated_at = clock_timestamp()
  where id = v_request.id;

  return jsonb_build_object(
    'request_id', v_request.id,
    'voucher_id', v_voucher.id,
    'voucher_code', v_voucher.voucher_code,
    'status', 'fulfilled'
  );
end;
$$;

revoke all on function public.eam_assign_portal_voucher(uuid, uuid) from public, anon, authenticated;
grant execute on function public.eam_assign_portal_voucher(uuid, uuid) to service_role;
