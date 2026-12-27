import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const worker = readFileSync("src/index.js", "utf8");
const migration = readFileSync("migrations/20261216_add_client_data_usage_and_history_pagination.sql", "utf8");
const deployWorkflow = readFileSync(".github/workflows/deploy-muhibu.yml", "utf8");
const syncMetadataMigration = readFileSync("migrations/20261227082452_backfill_acknowledged_voucher_sync_metadata.sql", "utf8");
const counterMigration = readFileSync("migrations/20261216_fix_routeros_session_counter_baselines.sql", "utf8");
const routerScript = readFileSync("routeros/eam-wifi-active-sync.rsc", "utf8");
const commandAgent = readFileSync("routeros/eam-wifi-command-agent.rsc", "utf8");
const legacyDisableMigration = readFileSync("migrations/20261219_disable_legacy_vouchers_by_username.sql", "utf8");
const usageDocs = readFileSync("docs/mikrotik-voucher-usage-sync.md", "utf8");
const portal = readFileSync("hotspot/login.html", "utf8");
const dormantMigration = readFileSync("migrations/20261219_add_portal_requests_and_dormant_expiry.sql", "utf8");
const wrangler = readFileSync("wrangler.toml", "utf8");
const sessionMigration = readFileSync("migrations/20261219_sync_router_sessions_to_voucher_sessions.sql", "utf8");
const activeSnapshotMigration = readFileSync("migrations/20261227091558_restore_router_active_session_snapshot_sync.sql", "utf8");
const reconnectExpiryMigration = readFileSync("migrations/20261219_reset_dormant_timer_on_reconnect.sql", "utf8");
const closeDormantMigration = readFileSync("migrations/20261219_close_dormant_voucher_sessions.sql", "utf8");
const resumeGuardMigration = readFileSync("migrations/20261219_guard_session_resume_on_voucher_state.sql", "utf8");
const statusPage = readFileSync("hotspot/status.html", "utf8");

for (const assertion of [
  ["business_location", "Global router overview must include business location"],
  ["voucher_value_tzs", "Global router overview must report issued voucher value"],
  ["active_clients", "Global router overview must show fresh active-client counts"],
  ["pending_commands", "Global router overview must report queued commands"],
  ['&order=attempts.asc,created_at.asc&limit=', "Retry queue must prioritize least-attempted commands to prevent starvation"],
  ['url.pathname.endsWith("/disable") && url.pathname.includes("/users/")', "Remote Hotspot account disable route must be wired"],
  ["queued_until_router_reconnects", "Offline router actions must remain queued until reconnection"],
  ["attempts: Math.max(0, Number(command.attempts) || 0) + 1", "Router command retries must be tracked on acknowledgement"],
  ['"&status=in.(pending,failed)"', "Router ACK must update only pending or failed commands"],
  ['"command_ack_race_lost"', "Concurrent router ACK retries must be handled safely"],
  ['command.status === "acknowledged"', "Duplicate router ACKs must be idempotent"],
  ['command_ack_race_lost', "Concurrent router ACK retries must be handled safely"],
  ["Zima akaunti ya Hotspot", "Online EAM Hotspot users must have a remote disable control"]
]) assert.ok(worker.includes(assertion[0]), assertion[1]);

for (const route of [
  "/api/router/active-sessions",
  "/api/router/vouchers/usage-sync",
  "/api/vouchers",
  "/api/portal/request",
  "/api/portal/request/restore",
  "/api/portal/requests"
]) assert.ok(worker.includes(route), `Missing API route: ${route}`);

for (const field of ["bytes_in", "bytes_out"]) {
  assert.ok(migration.includes(field), `Migration does not add ${field}`);
  assert.ok(worker.includes(field), `Worker does not process ${field}`);
  assert.ok(routerScript.includes(field.replace("_", "-")), `RouterOS sync does not send ${field}`);
}
assert.ok(routerScript.includes("/ip hotspot user get"), "Traffic counters must be read from the HotSpot user record");
assert.ok(!routerScript.includes("/ip hotspot active get $activeId bytes-in"), "Do not read byte counters from the active-session menu");
assert.ok(counterMigration.includes("counter_baseline_set"), "New migration must establish a per-session counter baseline");
assert.ok(worker.includes("history_limit"), "History page size is not wired into the API");
assert.ok(worker.includes("history_offset"), "History offset is not wired into the API");
assert.ok(worker.includes("history_from") && worker.includes("history_to"), "History date filters are missing");
assert.ok(worker.includes(":local usedTime [:totime $used]"), "RouterOS zero-duration normalization is missing");
assert.ok(worker.includes("usageResult") && worker.includes("synced_count"), "Usage sync diagnostics are missing");
assert.ok(worker.includes("historyExportButton"), "History CSV export control is missing");
assert.ok(migration.includes("greatest(router_client_history.bytes_in, excluded.bytes_in)"), "History byte counters must be monotonic");
assert.ok(usageDocs.includes("30 seconds"), "Traffic sampling limitations are not documented");
assert.ok(worker.includes("function parseRouterDurationSeconds(value)"), "RouterOS duration parser is missing");
assert.ok(worker.includes("parseRouterDurationSeconds(v.active_session?.session_time_left)"), "Voucher cards must use the live RouterOS remaining time while online");
assert.ok(worker.includes("parseRouterDurationSeconds(session?.session_time_left)"), "Client status must use the live RouterOS remaining time while online");
assert.ok(worker.includes("Muda umesimama ikiwa offline"), "Offline pause state must be visible to the operator");
assert.ok(worker.includes("RouterOS ndiyo chanzo cha muda uliobaki"), "The UI must explain RouterOS as the authoritative timer");
assert.ok(worker.includes("limit-uptime=$limitText"), "New RouterOS vouchers must enforce their uptime quota on the router");
assert.ok(worker.includes(':tonum $validitySecondsRaw'), "Calendar validity values returned as JSON strings must be normalized before numeric validation");
assert.ok(worker.includes('validity_seconds: pkg.validity_seconds == null ? null : Number(pkg.validity_seconds)'), "New calendar voucher commands must send validity_seconds as a JSON number");
assert.ok(worker.includes(':onerror commandError in={') && worker.includes('MUHIBU command failed '), "RouterOS command failures must log the actual RouterOS error for diagnosis");


assert.ok(worker.includes('const code = "EAM" + part'), "New voucher generator must use EAM + 10 unhyphenated characters");
assert.ok(worker.includes("const newCodeFormat = /^EAM"), "Worker must validate the new voucher format");
assert.ok(worker.includes("const oldCodeFormat = /^EAM-"), "Worker must preserve legacy EAM- voucher compatibility");
assert.ok(worker.includes("voucher_sessions?select=voucher_id,used_seconds,status") && worker.includes("v.router_username || v.voucher_code"), "New voucher usage and online state must work without the old EAM- usage-sync filter");
assert.ok(worker.includes("value?.voucher_code||value?.username"), "Client online/offline matching must recognize native EAM voucher codes");
assert.ok(portal.includes("EAM[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}"), "Captive portal must accept new EAM + 10 codes");
assert.ok(portal.includes("EAM-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}"), "Captive portal must preserve old voucher codes");
assert.ok(portal.includes("paymentPhoneForm") && portal.includes("Cash mkononi"), "Portal must provide separate mobile-payment and cash flows");
assert.ok(portal.includes("function packageDuration(p)") && portal.includes("p.validity_seconds"), "Calendar packages must display their validity duration");
assert.ok(portal.includes("localStorage") && portal.includes("/api/portal/request"), "Portal must save and restore mobile-payment progress");
assert.ok(worker.includes('url.pathname.endsWith("/assign")') && worker.includes("eam_assign_portal_voucher"), "Portal requests must support atomic voucher assignment");
assert.ok(worker.includes("available_vouchers") && worker.includes("last_router_sync_at=not.is.null"), "Only unused vouchers confirmed on MikroTik may be offered for portal assignment");
assert.ok(worker.includes("assigned_voucher_id") && worker.includes("assigned_voucher"), "Portal restore must return the voucher assigned to the requesting device");
assert.ok(portal.includes("function showAssignedVoucher") && portal.includes("pollAssignedVoucher"), "Captive portal must automatically receive and display an assigned voucher");
assert.ok(portal.includes("INGIA KWENYE INTERNET") && portal.includes("input.readOnly=true"), "Assigned voucher must be locked and customer must only be able to connect");

for (const match of portal.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) { if (match[1].trim()) assert.doesNotThrow(() => new Function(match[1]), "Captive portal inline JavaScript must parse"); }
assert.ok(worker.includes("eam_expire_dormant_vouchers") && worker.includes("async scheduled"), "Worker must schedule dormant voucher expiry");
assert.ok(worker.includes('if(s==="expired"||s==="exhausted")return"expired"'), "Exhausted vouchers must be counted in the expired voucher group");
assert.ok(worker.includes('.filter(v=>!["expired","exhausted","revoked"].includes(String(v.status||"").toLowerCase()))') && worker.includes('!["expired","exhausted","revoked"].includes(String(v.status||"").toLowerCase())') && worker.includes('makeSection("Vocha Zime-expire",expired,false,"EXPIRED")'), "Terminal vouchers must not appear in online/offline lists and must have an expired section");
const heartbeatGenerator = worker.slice(worker.indexOf("const heartbeatLines"), worker.indexOf("const agentLines"));
assert.ok(heartbeatGenerator.includes("activePayload") && !heartbeatGenerator.includes(":if ([:len $activeRecords] > 0) do={"), "Generated RouterOS script must send empty active snapshots so disconnects are recorded");
assert.ok(dormantMigration.includes("interval '72 hours'") && dormantMigration.includes("active_sync_at >= v_now - interval '2 minutes'"), "Dormant expiry must use 72 hours and fresh router snapshots");
assert.ok(sessionMigration.includes("status = 'paused'") && sessionMigration.includes("disconnected_at = v_now"), "RouterOS snapshots must pause sessions and stamp the actual disconnect");
assert.ok(activeSnapshotMigration.includes("insert into public.router_active_sessions") && activeSnapshotMigration.includes("delete from public.router_active_sessions"), "Every authenticated RouterOS snapshot, including an empty one, must refresh the live-session table");
assert.ok(activeSnapshotMigration.includes("paused_voucher_sessions") && activeSnapshotMigration.includes("update public.vouchers v"), "RouterOS snapshots must pause disconnected voucher sessions without resetting usage");
assert.ok(activeSnapshotMigration.includes("counter_start_in") && activeSnapshotMigration.includes("counter_start_out"), "Active snapshot repair must preserve monotonic per-session traffic counters");
assert.ok(sessionMigration.includes("session_paused") && sessionMigration.includes("router_active_sessions"), "Same-device reconnect must wait for an authoritative active router snapshot");
assert.ok(reconnectExpiryMigration.includes("status = 'paused'") && reconnectExpiryMigration.includes("disconnected_at = null"), "RouterOS reconnect must reset the dormant clock");
assert.ok(resumeGuardMigration.includes("v.status in ('active','paused')") && resumeGuardMigration.includes("v.expires_at > v_now") && resumeGuardMigration.includes("sum(all_sessions.used_seconds)"), "Expired and exhausted vouchers must never be resumed by a router snapshot");
assert.ok(reconnectExpiryMigration.includes("router_active_sessions") && reconnectExpiryMigration.includes("interval '2 minutes'"), "Dormant expiry must not expire a currently online router voucher");
assert.ok(closeDormantMigration.includes("set status = 'closed'") && closeDormantMigration.includes("from expired e"), "Dormant-expired voucher sessions must be closed");
assert.ok(legacyDisableMigration.includes("'username', e.username"), "Legacy expiry commands must include the RouterOS username");
assert.ok(commandAgent.includes("comment=$voucherComment") && commandAgent.includes("where name=$legacyUsername"), "RouterOS command agent must disable legacy usernames and both voucher comment formats");
assert.ok(worker.includes("legacyUsername") && worker.includes("voucherComment"), "Generated RouterOS command agent must support legacy voucher disable");
assert.ok(worker.includes("skippedNative") && worker.includes("EAM-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}"), "Legacy importer must not duplicate old native EAM vouchers");
assert.ok(statusPage.includes('d.error==="session_paused"') && statusPage.includes('d.error==="session_timed_out"'), "Status page must retry transient router-confirmed session pauses");
for (const match of statusPage.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) { if (match[1].trim()) assert.doesNotThrow(() => new Function(match[1]), "Status page inline JavaScript must parse"); }
assert.ok(dormantMigration.includes("'voucher_disable'"), "Dormant expiry must queue MikroTik voucher disable commands");
assert.ok(wrangler.includes('crons = ["*/5 * * * *"]'), "Cloudflare cron must run the dormant-expiry job");
assert.ok(worker.includes("setupDashboardTabs") && worker.includes("dashboardNav"), "Dashboard sections must use compact tab navigation");
assert.ok(worker.includes('nav.dataset.active||"clientStatusPanel"'), "Online/offline customer status must remain the first visible dashboard section");
assert.ok(worker.includes("togglePassword") && worker.includes("aria-pressed"), "System login must provide an accessible password visibility toggle");
assert.ok(worker.includes("[:pick $username 0 3] =") && worker.includes('"EAM"'), "Generated RouterOS sync must recognize new EAM voucher usernames");

assert.ok(worker.includes("const uniqueCandidateNames = [...new Set(candidateNames)]") && worker.includes("username_normalized=in.("), "Legacy voucher import must batch existing-row lookups to stay within the Workers subrequest budget");
assert.ok(worker.includes("existingByUsername.get(normalized)") && !worker.includes('username_normalized=eq." + encodeURIComponent(normalized)'), "Legacy voucher import must reuse the batched lookup instead of issuing one query per voucher");


assert.ok(worker.includes("function voucherHasSessionHistory(v)") && worker.includes('if(state==="history")return voucherHasSessionHistory(v)'), "Voucher list must expose an explicit filter for vouchers with router session history");
assert.ok(worker.includes('["history","Zenye historia ya kuunganishwa"]') && worker.includes("totals.history++") && worker.includes("counts.history++"), "Session-history totals must be visible globally and per package");


assert.ok(worker.includes("&status=eq.pending&order=created_at.asc&limit=50") && worker.includes("&status=eq.failed&or=(acknowledged_at.is.null,acknowledged_at.lt.") && worker.includes("Date.now() - 60000") && !worker.includes("attempts.lt.3"), "Failed voucher commands must retry without a hard cap and with a 60-second backoff");
assert.ok(!worker.includes("failedUpsertLimitReached") && !worker.includes("voucher_upsert_failed_three_times") && !worker.includes("failed_voucher_id_invalid"), "Transient router command failures must never auto-revoke or remove a voucher");
const clientStatusRenderer = worker.slice(worker.indexOf("function renderClientStatus"), worker.indexOf("function parseRouterDurationSeconds"));
assert.ok(worker.includes("const hideClientNetworkIdentifiers = ({ address: _address, mac_address: _macAddress, ...safeSession }) => safeSession") && worker.includes(".map(hideClientNetworkIdentifiers)"), "Dashboard API must strip client IP and MAC before returning sessions/history");
assert.ok(!clientStatusRenderer.includes("session?.address") && !clientStatusRenderer.includes("history.address") && !clientStatusRenderer.includes("session.address"), "Client dashboard must not display raw IP or MAC identifiers");
assert.ok(worker.includes('const fields=["username","connected_at","disconnected_at","login_by","bytes_in","bytes_out"]'), "Client history CSV export must not include IP or MAC identifiers");

assert.ok(worker.includes("&command_type=eq.voucher_upsert&status=in.(pending,failed)&order=created_at.desc"), "Dashboard refresh must fetch only outstanding voucher sync commands, not the full acknowledged history");
assert.ok(worker.includes("commandAt > lastSyncedAt") && worker.includes('lastSyncedAt > 0 ? "synced"'), "Voucher sync state must use persisted router confirmation timestamps");
assert.ok(syncMetadataMigration.includes("status = 'acknowledged'") && syncMetadataMigration.includes("last_router_sync_at = a.acknowledged_at") && syncMetadataMigration.includes("v.last_router_sync_at is null"), "Backfill must only restore missing metadata from acknowledged router commands");

assert.ok(worker.includes('refreshToken=data.refresh_token||""') && worker.includes('authRequest("token?grant_type=refresh_token"'), "Login must retain the Supabase refresh token and refresh expired access tokens");
assert.ok(worker.includes("if(r.status===401&&refreshToken)") && worker.includes("authRefreshPromise"), "Dashboard API must retry one unauthorized request through a single-flight refresh");
assert.ok(worker.includes('refreshToken="";authRefreshPromise=null'), "Logout must clear both access and refresh credentials");

assert.ok(worker.includes("function voucherWasSold(v){return Boolean(v.sold_at)}") && worker.includes("function voucherSaleTimestamp(v){return v.sold_at||null}"), "Sales and revenue must be based only on an explicit sold_at record");
assert.ok(worker.includes('if(state==="sold")return voucherWasSold(v)') && worker.includes("if(voucherWasSold(v))totals.sold++"), "Sold filters and totals must exclude vouchers that are only active or used");
assert.ok(worker.includes('"Vocha zilizouzwa"') && !worker.includes('"Vocha zilizouzwa / zilizotumika"'), "Analytics must label explicit sales separately from usage");

assert.ok(worker.includes("const isSold = Boolean(voucher.sold_at)") && worker.includes("if (hasUsage) stats.used_voucher_count += 1;"), "Router rollups must separate explicitly sold vouchers from vouchers with usage history");
assert.ok(worker.includes('" · Zimetumika: "+(stats.used_voucher_count||0)+'), "Router cards must display usage separately from recorded sales");

const checkinRouteStart = worker.indexOf('url.pathname === "/api/router/checkin"');
const subscriptionGuardIndex = worker.indexOf('return fail("router_subscription_inactive", 402)', checkinRouteStart);
const commandDeliveryIndex = worker.indexOf("let commands = [];", checkinRouteStart);
assert.ok(worker.includes('if (!["trial", "active"].includes(router.subscription_status))') && subscriptionGuardIndex > checkinRouteStart && commandDeliveryIndex > subscriptionGuardIndex, "Expired or suspended routers must be blocked before command delivery");
assert.ok(worker.includes('r.integration_status === "suspended"') && worker.includes('"IMESITISHWA"'), "Suspended router state must remain visible instead of being overwritten as online/offline");

assert.ok(deployWorkflow.includes("Validate Worker before deployment") && deployWorkflow.includes("run: npm run check"), "Production deployment must run Worker validation before deploying");
assert.ok(deployWorkflow.includes("/health/supabase") && deployWorkflow.includes("Production Worker and Supabase connection are healthy"), "Production deployment must verify the live Worker and Supabase connection afterward");

console.log("MUHIBU checks passed: Worker syntax, portal payments and recovery, EAM voucher formats, dormant expiry, dashboard tabs, and MikroTik usage history.");

assert.ok(worker.includes("saveVoucherSyncMetadata") && worker.includes("router_username: username, last_router_sync_at: syncedAt"), "Successful voucher_upsert acknowledgements must persist router identity and sync timestamps");
assert.ok(worker.includes("voucher_sync_metadata_save_failed"), "Voucher sync metadata failures must not be silently reported as a complete sync");
assert.ok(worker.includes('["HAIJATHIBITISHWA","Hali ya sasa"]') && worker.includes("Active Hotspot sync ya mwisho") && worker.includes("Umri wa taarifa za Active Hotspot"), "Stale Active Hotspot data must be shown as unverified with its last sync time and age");

assert.ok(worker.includes("errorJson") && worker.includes("voucher_sync_metadata_save_failed"), "Generated RouterOS command agent must report detailed failures and voucher metadata failures");
assert.ok(worker.includes("voucher_add_not_confirmed_on_router") && worker.includes("voucher_add_username_verification_failed"), "Voucher upsert must verify the created RouterOS user before acknowledging success");
assert.ok(worker.includes("existingName != $username"), "Existing voucher IDs must not be acknowledged when the RouterOS username differs");
assert.ok(worker.includes("overlapping run skipped"), "Generated command agent must prevent overlapping RouterOS poll runs");
assert.ok(worker.includes("ack_fetch_not_finished") && worker.includes("ack_api_rejected"), "Command acknowledgements must verify the HTTP response and API result before logging success");

assert.ok(worker.includes("acknowledged_at: new Date().toISOString()"), "Failed command acknowledgements must record the last attempt time for retry backoff");
assert.ok(worker.includes("router_command_retry_queue_unavailable"), "Retry queue query failures must be surfaced separately from new-command queue failures");

assert.ok(routerScript.includes("eam-wifi-active-sync-v2") && routerScript.includes("[:jobname]"), "Active Hotspot sync must use a guarded non-overlapping v2 scheduler");
assert.ok(routerScript.includes(":serialize value=$item to=json") && routerScript.includes("activeCount > 100"), "Active Hotspot sync must serialize JSON safely and refuse partial oversized snapshots");
assert.ok(routerScript.includes("MUHIBU active sync v2 failed:") && routerScript.includes("check-certificate=yes"), "Active Hotspot sync must log the actual failure and require verified TLS");
assert.ok(commandAgent.includes("eam-wifi-command-agent-v2") && commandAgent.includes("interval=30s"), "Router command agent installer must use one stable 30-second poller");
assert.ok(commandAgent.includes('remove [find name="eam-wifi-agent"]') && commandAgent.includes('remove [find name="eam-wifi-command-agent"]'), "Router command agent installer must retire duplicate legacy pollers after installing v2");

assert.ok(worker.includes("saveVoucherSyncMetadata") && worker.includes("Date.now() - 60000"), "Worker must persist router voucher confirmations and back off failed command retries");
assert.ok(worker.includes("HAIJATHIBITISHWA") && worker.includes("Active Hotspot sync ya mwisho"), "Customer active-sync status must not be confused with voucher delivery status");
assert.ok(worker.includes('[online.length,"Wateja ONLINE"]') && worker.includes('[offline.length,"Wateja OFFLINE"]'), "Customer dashboard summary must show verified online and offline counts separately");
assert.ok(worker.includes('["HAIJATHIBITISHWA","Hali ya sasa"]') && worker.includes("activeSync.age_seconds%60"), "Stale active-session snapshots must show unverified state and sync age instead of a false online count");
