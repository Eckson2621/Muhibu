# MUHIBU live Active Hotspot sync for RouterOS 7
# Reads the existing router token from eam-wifi-heartbeat.
# Sends the exact current /ip hotspot active list every 30 seconds.
# Does not modify hotspot users, sessions, cookies, profiles or portal files.

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
:local heartbeatId ""
:foreach scriptId in=[/system script find] do={
  :if ([/system script get $scriptId name]="eam-wifi-heartbeat") do={ :set heartbeatId $scriptId }
}
:if ($heartbeatId="") do={ :log error "MUHIBU active sync: heartbeat script missing"; :return }
:local heartbeatSource [/system script get $heartbeatId source]
:local tokenMarker ":local token \""
:local tokenStart [:find $heartbeatSource $tokenMarker]
:if ([:typeof $tokenStart]="nil") do={ :log error "MUHIBU active sync: token marker missing"; :return }
:set tokenStart ($tokenStart + 14)
:local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
:if ([:typeof $tokenEnd]="nil") do={ :log error "MUHIBU active sync: token end missing"; :return }
:local token [:pick $heartbeatSource $tokenStart $tokenEnd]
:if ([:len $token]!=64) do={ :log error "MUHIBU active sync: invalid token"; :return }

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
  :if ([:len $userIds] > 0) do={ :set bytesIn [/ip hotspot user get [:pick $userIds 0] bytes-in]; :set bytesOut [/ip hotspot user get [:pick $userIds 0] bytes-out] }
  :local server [/ip hotspot active get $activeId server]
  :if (!$first) do={ :set records ($records . ",") }
  :set first false
  :set records ($records . "{\"username\":\"" . $username . "\",\"address\":\"" . $address . "\",\"mac_address\":\"" . $mac . "\",\"login_by\":\"" . $loginBy . "\",\"uptime\":\"" . $uptime . "\",\"session_time_left\":\"" . $timeLeft . "\",\"bytes_in\":" . $bytesIn . ",\"bytes_out\":" . $bytesOut . ",\"server\":\"" . $server . "\"}")
}
:local payload ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\",\"sessions\":[" . $records . "]}")
:do {
  :local result [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/active-sessions" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
  :if (($result->"status")!="finished") do={ :error "request_not_finished" }
  :local parsed [:deserialize from=json value=($result->"data")]
  :if (($parsed->"ok")!=true) do={ :error "API_rejected_active_snapshot" }
  :log info ("MUHIBU active sync: " . ($parsed->"active_count") . " clients")
} on-error={
  :log warning "MUHIBU active sync failed; previous dashboard snapshot may be stale"
}

/system scheduler remove [find name="eam-wifi-active-sync"]
/system script remove [find name="eam-wifi-active-sync"]
/system script add name="eam-wifi-active-sync" policy=ftp,read,write,test source={
  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local heartbeatId ""
  :foreach scriptId in=[/system script find] do={
    :if ([/system script get $scriptId name]="eam-wifi-heartbeat") do={ :set heartbeatId $scriptId }
  }
  :if ($heartbeatId="") do={ :log error "MUHIBU active sync: heartbeat script missing"; :return }
  :local heartbeatSource [/system script get $heartbeatId source]
  :local tokenMarker ":local token \""
  :local tokenStart [:find $heartbeatSource $tokenMarker]
  :if ([:typeof $tokenStart]="nil") do={ :log error "MUHIBU active sync: token marker missing"; :return }
  :set tokenStart ($tokenStart + 14)
  :local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
  :if ([:typeof $tokenEnd]="nil") do={ :log error "MUHIBU active sync: token end missing"; :return }
  :local token [:pick $heartbeatSource $tokenStart $tokenEnd]
  :if ([:len $token]!=64) do={ :log error "MUHIBU active sync: invalid token"; :return }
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
    :if ([:len $userIds] > 0) do={ :set bytesIn [/ip hotspot user get [:pick $userIds 0] bytes-in]; :set bytesOut [/ip hotspot user get [:pick $userIds 0] bytes-out] }
    :local server [/ip hotspot active get $activeId server]
    :if (!$first) do={ :set records ($records . ",") }
    :set first false
    :set records ($records . "{\"username\":\"" . $username . "\",\"address\":\"" . $address . "\",\"mac_address\":\"" . $mac . "\",\"login_by\":\"" . $loginBy . "\",\"uptime\":\"" . $uptime . "\",\"session_time_left\":\"" . $timeLeft . "\",\"bytes_in\":" . $bytesIn . ",\"bytes_out\":" . $bytesOut . ",\"server\":\"" . $server . "\"}")
  }
  :local payload ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\",\"sessions\":[" . $records . "]}")
  :do {
    :local result [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/active-sessions" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
    :if (($result->"status")!="finished") do={ :error "request_not_finished" }
    :local parsed [:deserialize from=json value=($result->"data")]
    :if (($parsed->"ok")!=true) do={ :error "API_rejected_active_snapshot" }
    :log info ("MUHIBU active sync: " . ($parsed->"active_count") . " clients")
  } on-error={ :log warning "MUHIBU active sync failed; previous dashboard snapshot may be stale" }
}
/system scheduler add name="eam-wifi-active-sync" interval=30s policy=ftp,read,write,test on-event="/system script run eam-wifi-active-sync"
/system script run eam-wifi-active-sync
