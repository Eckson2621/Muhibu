# MUHIBU / EAM-WIFI heartbeat repair for RouterOS 7.20.x
# Safe installer: keeps the existing credential-bearing eam-wifi-heartbeat script.
# The new script reads its token from that existing script; do NOT paste the token here.
# It replaces only the heartbeat scheduler event. It does not touch active-sync,
# command-agent, hotspot users, passwords, sessions, cookies, profiles or portal files.

:local oldIds [/system script find where name="eam-wifi-heartbeat"]
:if ([:len $oldIds] = 0) do={ :error "Existing credential script eam-wifi-heartbeat not found; stop without changing anything" }
:local oldId [:pick $oldIds 0]
:local oldSource [/system script get $oldId source]
:local marker ":local token \""
:local markerAt [:find $oldSource $marker]
:if ([:typeof $markerAt] = "nil") do={ :error "Token declaration not found in existing heartbeat; stop" }
:local tokenStart ($markerAt + [:len $marker])
:local tokenEnd [:find $oldSource "\"" $tokenStart]
:if ([:typeof $tokenEnd] = "nil") do={ :error "Token terminator not found; stop" }
:local token [:pick $oldSource $tokenStart $tokenEnd]
:if ([:len $token] != 64) do={ :error "Existing router token is not 64 characters; stop" }

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"

/system script remove [find where name="eam-wifi-heartbeat-v2"]
/system script add name="eam-wifi-heartbeat-v2" policy=ftp,read,write,test source={
  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local oldIds [/system script find where name="eam-wifi-heartbeat"]
  :if ([:len $oldIds] = 0) do={ :log error "MUHIBU heartbeat: credential source missing"; :return }
  :local oldSource [/system script get [:pick $oldIds 0] source]
  :local marker ":local token \""
  :local markerAt [:find $oldSource $marker]
  :if ([:typeof $markerAt] = "nil") do={ :log error "MUHIBU heartbeat: token declaration missing"; :return }
  :local tokenStart ($markerAt + [:len $marker])
  :local tokenEnd [:find $oldSource "\"" $tokenStart]
  :if ([:typeof $tokenEnd] = "nil") do={ :log error "MUHIBU heartbeat: token terminator missing"; :return }
  :local token [:pick $oldSource $tokenStart $tokenEnd]
  :if ([:len $token] != 64) do={ :log error "MUHIBU heartbeat: invalid token length"; :return }

  # Mark the router online without pulling commands; the separate agent handles commands.
  :local heartbeatPayload ("{\\\"router_id\\\":\\\"" . $routerId . "\\\",\\\"token\\\":\\\"" . $token . "\\\",\\\"heartbeat_only\\\":true}")
  :do {
    :local heartbeatResponse [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/checkin" http-method=post http-header-field="Content-Type: application/json" http-data=$heartbeatPayload check-certificate=yes output=user as-value]
    :if (($heartbeatResponse->"status") != "finished") do={ :error "heartbeat_fetch_not_finished" }
    :local heartbeatData ($heartbeatResponse->"data")
    :local heartbeatJson [:deserialize from=json value=$heartbeatData]
    :if (($heartbeatJson->"ok") != true) do={ :error "heartbeat_api_rejected" }
    :log info "MUHIBU heartbeat: router online"
  } on-error={
    :log warning "MUHIBU heartbeat: check-in failed; will retry next minute"
    :return
  }

  # Sync used/active legacy EAM- vouchers only; API accepts voucher UUIDs in comments.
  :local records ""
  :local first true
  :local count 0
  :foreach userId in=[/ip hotspot user find] do={
    :local username [/ip hotspot user get $userId name]
    :if ([:pick $username 0 4] = "EAM-") do={
      :local comment [/ip hotspot user get $userId comment]
      :if ([:pick $comment 0 9] = "EAM-WIFI:") do={
        :local voucherId [:pick $comment 9 [:len $comment]]
        :if ([:len $voucherId] = 36 && $count < 100) do={
          :local quota [/ip hotspot user get $userId limit-uptime]
          :local used [/ip hotspot user get $userId uptime]
          :local usedTime [:totime $used]
          :local activeIds [/ip hotspot active find where user=$username]
          :local activeTime "0s"
          :local activeJson "false"
          :if ([:len $activeIds] > 0) do={
            :set activeJson "true"
            :set activeTime [/ip hotspot active get [:pick $activeIds 0] uptime]
          }
          :if (($usedTime > 0s) || ($activeJson = "true")) do={
            :if (!$first) do={ :set records ($records . ",") }
            :set first false
            :set records ($records . "{\\\"voucher_id\\\":\\\"" . $voucherId . "\\\",\\\"username\\\":\\\"" . $username . "\\\",\\\"limit_uptime\\\":\\\"" . $quota . "\\\",\\\"uptime\\\":\\\"" . $used . "\\\",\\\"active_uptime\\\":\\\"" . $activeTime . "\\\",\\\"is_active\\\":" . $activeJson . "}")
            :set count ($count + 1)
          }
        }
      }
    }
  }

  :if ($count > 0) do={
    :local usagePayload ("{\\\"router_id\\\":\\\"" . $routerId . "\\\",\\\"token\\\":\\\"" . $token . "\\\",\\\"vouchers\\\":[" . $records . "]}")
    :do {
      :local usageResponse [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/vouchers/usage-sync" http-method=post http-header-field="Content-Type: application/json" http-data=$usagePayload check-certificate=yes output=user as-value]
      :if (($usageResponse->"status") != "finished") do={ :error "usage_fetch_not_finished" }
      :local usageData ($usageResponse->"data")
      :local usageJson [:deserialize from=json value=$usageData]
      :if (($usageJson->"ok") != true) do={ :error "usage_api_rejected" }
      :log info ("MUHIBU heartbeat: usage synced " . ($usageJson->"synced_count") . "; ignored " . ($usageJson->"ignored_count"))
    } on-error={
      :log warning "MUHIBU heartbeat: voucher usage sync failed; retrying next minute"
    }
  }
}

/system scheduler set [find where name="eam-wifi-heartbeat"] on-event="/system script run eam-wifi-heartbeat-v2" interval=1m
:if ([:len [/system scheduler find where name="eam-wifi-heartbeat"]] = 0) do={
  /system scheduler add name="eam-wifi-heartbeat" interval=1m policy=ftp,read,write,test on-event="/system script run eam-wifi-heartbeat-v2"
}
/system script run eam-wifi-heartbeat-v2
