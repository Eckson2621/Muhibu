# MUHIBU stable Active Hotspot sync installer for RouterOS 7.20+
# Keeps the existing router ID and token. Does not modify hotspot users,
# voucher passwords, active sessions, cookies, profiles or portal files.
# Installs a guarded v2 sync first, then retires only the old active-sync task.

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
:local heartbeatIds [/system script find where name="eam-wifi-heartbeat"]
:if ([:len $heartbeatIds] = 0) do={ :error "Existing heartbeat script not found; active sync was not changed" }
:local heartbeatSource [/system script get [:pick $heartbeatIds 0] source]
:local tokenMarker ":local token \\""
:local markerAt [:find $heartbeatSource $tokenMarker]
:if ([:typeof $markerAt] = "nil") do={ :error "Existing heartbeat token marker not found; active sync was not changed" }
:local tokenStart ($markerAt + [:len $tokenMarker])
:local tokenEnd [:find $heartbeatSource "\\"" $tokenStart]
:if ([:typeof $tokenEnd] = "nil") do={ :error "Existing heartbeat token terminator not found; active sync was not changed" }
:local token [:pick $heartbeatSource $tokenStart $tokenEnd]
:if ([:len $token] != 64) do={ :error "Existing heartbeat token is invalid; active sync was not changed" }

/system scheduler remove [find where name="eam-wifi-active-sync-v2"]
/system script remove [find where name="eam-wifi-active-sync-v2"]

/system script add name="eam-wifi-active-sync-v2" policy=ftp,read,write,test source={
  # Never overlap two snapshots. This protects RouterOS CPU and snapshot ordering.
  :if ([/system script job print count-only as-value where script=[:jobname]] > 1) do={
    :log warning "MUHIBU active sync: previous run is still active; skipped this interval"
    :return
  }

  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local heartbeatIds [/system script find where name="eam-wifi-heartbeat"]
  :if ([:len $heartbeatIds] = 0) do={ :log error "MUHIBU active sync: heartbeat script missing"; :return }
  :local heartbeatSource [/system script get [:pick $heartbeatIds 0] source]
  :local tokenMarker ":local token \\""
  :local markerAt [:find $heartbeatSource $tokenMarker]
  :if ([:typeof $markerAt] = "nil") do={ :log error "MUHIBU active sync: token marker missing"; :return }
  :local tokenStart ($markerAt + [:len $tokenMarker])
  :local tokenEnd [:find $heartbeatSource "\\"" $tokenStart]
  :if ([:typeof $tokenEnd] = "nil") do={ :log error "MUHIBU active sync: token terminator missing"; :return }
  :local token [:pick $heartbeatSource $tokenStart $tokenEnd]
  :if ([:len $token] != 64) do={ :log error "MUHIBU active sync: token length invalid"; :return }

  # The API accepts an atomic full snapshot of up to 100 active users.
  # Refuse oversized partial snapshots so no online client is falsely marked offline.
  :local activeCount [/ip hotspot active print count-only]
  :if ($activeCount > 100) do={
    :log warning ("MUHIBU active sync: " . $activeCount . " active users exceeds the safe 100-record snapshot; no partial snapshot sent")
    :return
  }

  :local records ""
  :local first true
  :foreach activeId in=[/ip hotspot active find] do={
    :local username [/ip hotspot active get $activeId user]
    :local address [/ip hotspot active get $activeId address]
    :local mac [/ip hotspot active get $activeId mac-address]
    :local loginBy [/ip hotspot active get $activeId login-by]
    :local uptime [/ip hotspot active get $activeId uptime]
    :local timeLeft [/ip hotspot active get $activeId session-time-left]
    :local userIds [/ip hotspot user find where name=$username]
    :local bytesIn 0
    :local bytesOut 0
    :if ([:len $userIds] > 0) do={
      :set bytesIn [/ip hotspot user get [:pick $userIds 0] bytes-in]
      :set bytesOut [/ip hotspot user get [:pick $userIds 0] bytes-out]
    }
    :local server [/ip hotspot active get $activeId server]

    # Serialize each row as JSON so usernames/addresses cannot break the payload.
    :local item {username=$username;address=$address;mac_address=$mac;login_by=$loginBy;uptime=$uptime;session_time_left=$timeLeft;bytes_in=$bytesIn;bytes_out=$bytesOut;server=$server}
    :local itemJson [:serialize value=$item to=json options=json.no-string-conversion]
    :if (!$first) do={ :set records ($records . ",") }
    :set first false
    :set records ($records . $itemJson)
  }

  :local payload ("{\\"router_id\\":\\"" . $routerId . "\\",\\"token\\":\\"" . $token . "\\",\\"sessions\\":[" . $records . "]}")
  :local fetchError ""
  :local fetchFailed [:onerror e in={
    :local response [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/active-sessions" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
    :if (($response->"status") != "finished") do={ :error "active_snapshot_fetch_not_finished" }
    :local parsed [:deserialize from=json value=($response->"data")]
    :if (($parsed->"ok") != true) do={ :error "active_snapshot_api_rejected" }
    :log info ("MUHIBU active sync v2: " . ($parsed->"active_count") . " clients")
  } do={
    :set fetchError $e
  }]
  :if ($fetchFailed) do={
    :log warning ("MUHIBU active sync v2 failed: " . $fetchError)
  }
}

/system scheduler add name="eam-wifi-active-sync-v2" interval=30s policy=ftp,read,write,test on-event="/system script run eam-wifi-active-sync-v2"
# The replacement is installed before the previous scheduler/script are retired.
/system scheduler remove [find where name="eam-wifi-active-sync"]
/system script remove [find where name="eam-wifi-active-sync"]
/system script run eam-wifi-active-sync-v2
