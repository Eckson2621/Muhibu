-- Explicitly deny direct API-role access; the Worker accesses this table with service_role only.
create policy "No direct access to captive portal requests"
  on public.captive_portal_requests
  for all
  to anon, authenticated
  using (false)
  with check (false);

create index if not exists captive_portal_requests_package_idx
  on public.captive_portal_requests (package_id);
