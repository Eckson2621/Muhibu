# MUHIBU MikroTik voucher usage synchronization

## Flow

- MUHIBU creates a voucher and queues a `voucher_upsert` command.
- The router heartbeat applies pending commands and acknowledges them.
- The same heartbeat reads RouterOS Hotspot user cumulative `uptime` and, when connected, the active session `uptime`.
- The router sends usage snapshots to `POST /api/router/vouchers/usage-sync` using its paired router ID and token.
- The Worker validates the router, voucher UUID, package quota, and duration values before updating the existing `public.vouchers` row.

## Accounting rules

- Used time is cumulative RouterOS user uptime plus the currently active session uptime.
- Database usage is monotonic: an older or delayed snapshot cannot reduce previously recorded usage.
- Used time is capped at the package's included seconds.
- Existing `limit-uptime` is never reset during voucher re-sync.
- Calendar-based packages are not treated as uptime packages.
- The router sends snapshots only for EAM vouchers that are active or have recorded usage.


The pairing agent normalizes RouterOS HotSpot user uptime with `:totime` before deciding whether to send a usage record. This treats both `0s` and clock-style zero values such as `00:00:00` as zero, so unused vouchers are not repeatedly submitted as usage. The agent also logs the API's synced and ignored counts after each successful usage batch.

## Deployment and router update

After the Worker release is deployed, generate a fresh MikroTik pairing script in MUHIBU and install it on the router. Pairing tokens are one-time secrets; do not share the generated script publicly. The scheduler sends usage snapshots every minute.

## Verification

Check a voucher in RouterOS with:

```routeros
/ip hotspot user print detail where name="EAM-VOUCHER-USERNAME"
/ip hotspot active print detail where user="EAM-VOUCHER-USERNAME"
```

Then refresh the MUHIBU voucher list and compare used and remaining time. A successful source commit or database migration alone does not prove that the live Worker or router script has been updated.


## Client traffic and durable usage history

The active-session sync reads cumulative `bytes-in` (client upload) and `bytes-out` (client download) from the matching `/ip hotspot user` record; these counters are not read from `/ip hotspot active`. MUHIBU establishes a per-session baseline at the first snapshot, then stores only the increase since that baseline as `bytes_in` and `bytes_out` on the live row and durable history row. The dashboard maps `bytes_out` to Download and `bytes_in` to Upload, following MikroTik's documented direction. The history RPC keeps counters monotonic, so a delayed or repeated snapshot cannot lower the stored traffic totals.

The dashboard's **Wateja na Matumizi** section displays Download and Upload totals for active clients. The history panel supports local-date filtering, loads records in pages of up to 500, and exports the records currently loaded in the browser to CSV. Selecting another page or refreshing starts from the first page unless the user explicitly requests the next page.

To enable traffic counters, apply migration `20261216_add_client_data_usage_and_history_pagination.sql`, deploy the Worker code, then install the updated `routeros/eam-wifi-active-sync.rsc` script on the paired router. The script reads the existing token from `eam-wifi-heartbeat`; it does not change Hotspot users, sessions, profiles, or portal files.

Traffic totals are RouterOS counters sampled every 30 seconds. They are useful for operational monitoring and session history, but the final interval immediately before a disconnect may not be captured if the client disconnects between snapshots.


## Pause and resume for uptime vouchers

For packages with `time_mode=uptime`, MUHIBU provisions the HotSpot user with RouterOS `limit-uptime` equal to the package quota. RouterOS counts cumulative HotSpot user uptime, not calendar time, so the quota naturally pauses whenever the client has no active HotSpot session and resumes on the next successful login. The router remains the enforcement authority; the dashboard never grants extra time.

While a client is online, the dashboard displays the current `session-time-left` reported by `/ip hotspot active`, refreshed with the active-session snapshot. When offline, it displays the last synchronized cumulative usage and does not run a browser-side countdown. The next usage heartbeat reconciles the final RouterOS uptime after a disconnect. This keeps the displayed timer aligned with the router and avoids consuming time during offline periods.

This behavior applies to uptime-based vouchers. Calendar-based packages retain their calendar validity rules.
