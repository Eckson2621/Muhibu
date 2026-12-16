alter table public.vouchers add column if not exists voucher_code text;

-- Older app-generated vouchers used the same value for username and password.
-- Recover that value where RouterOS sync already recorded the username.
update public.vouchers
set voucher_code = router_username
where voucher_code is null
  and router_username is not null;
