alter table public.vouchers add column if not exists voucher_code text;

-- Older app-generated vouchers used the same value for username and password.
-- Recover that value where RouterOS sync already recorded the username.
update public.vouchers
set voucher_code = router_username
where voucher_code is null
  and router_username is not null;

-- Recover remaining generated vouchers from their queued RouterOS upsert payloads.
update public.vouchers v
set voucher_code = c.payload->>'username'
from public.router_commands c
where v.voucher_code is null
  and c.command_type = 'voucher_upsert'
  and c.payload->>'voucher_id' = v.id::text
  and nullif(c.payload->>'username', '') is not null;
