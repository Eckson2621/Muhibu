-- Backfill router-confirmation metadata for vouchers whose MikroTik upsert
-- commands were already acknowledged before the Worker began persisting it.
-- This does not change voucher status, codes, credentials, usage, or sessions.
with latest_acknowledged as (
  select distinct on (router_id, payload->>'voucher_id')
    router_id,
    payload->>'voucher_id' as voucher_id,
    payload->>'username' as username,
    acknowledged_at
  from public.router_commands
  where command_type = 'voucher_upsert'
    and status = 'acknowledged'
    and acknowledged_at is not null
    and payload ? 'voucher_id'
    and payload ? 'username'
  order by router_id, payload->>'voucher_id', acknowledged_at desc, created_at desc
)
update public.vouchers as v
set router_username = a.username,
    last_router_sync_at = a.acknowledged_at
from latest_acknowledged as a
where v.router_id = a.router_id
  and v.id::text = a.voucher_id
  and v.last_router_sync_at is null
  and a.username ~ '^EAM(?:[A-Z0-9]{10}|-[A-Z0-9]{8}-[A-Z0-9]{8})$';
