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

## Deployment and router update

After the Worker release is deployed, generate a fresh MikroTik pairing script in MUHIBU and install it on the router. Pairing tokens are one-time secrets; do not share the generated script publicly. The scheduler sends usage snapshots every minute.

## Verification

Check a voucher in RouterOS with:

```routeros
/ip hotspot user print detail where name="EAM-VOUCHER-USERNAME"
/ip hotspot active print detail where user="EAM-VOUCHER-USERNAME"
```

Then refresh the MUHIBU voucher list and compare used and remaining time. A successful source commit or database migration alone does not prove that the live Worker or router script has been updated.
