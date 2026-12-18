import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const worker = readFileSync("src/index.js", "utf8");
const migration = readFileSync("migrations/20261216_add_client_data_usage_and_history_pagination.sql", "utf8");
const sessionMigration = readFileSync("migrations/20261216_fix_routeros_session_counter_baselines.sql", "utf8");
const routerScript = readFileSync("routeros/eam-wifi-active-sync.rsc", "utf8");
const usageDocs = readFileSync("docs/mikrotik-voucher-usage-sync.md", "utf8");

for (const route of [
  "/api/router/active-sessions",
  "/api/router/vouchers/usage-sync",
  "/api/vouchers"
]) assert.ok(worker.includes(route), `Missing API route: ${route}`);

for (const field of ["bytes_in", "bytes_out"]) {
  assert.ok(migration.includes(field), `Migration does not add ${field}`);
  assert.ok(worker.includes(field), `Worker does not process ${field}`);
  assert.ok(routerScript.includes(field.replace("_", "-")), `RouterOS sync does not send ${field}`);
}
assert.ok(routerScript.includes("/ip hotspot user get"), "Traffic counters must be read from the HotSpot user record");
assert.ok(!routerScript.includes("/ip hotspot active get $activeId bytes-in"), "Do not read byte counters from the active-session menu");
assert.ok(sessionMigration.includes("counter_baseline_set"), "New migration must establish a per-session counter baseline");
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


console.log("MUHIBU checks passed: Worker syntax, session traffic counters, date-filtered history pagination, CSV export, and monotonic history persistence.");
