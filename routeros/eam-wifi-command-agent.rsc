# EAM-WIFI RouterOS 7 command agent installer
# Before importing, replace REPLACE_WITH_EXISTING_ROUTER_TOKEN_64_HEX with
# the token already inside /system script eam-wifi-heartbeat.
# Do not create a new token and do not remove the existing heartbeat script.

/system scheduler remove [find name="eam-wifi-command-agent"]
/system script remove [find name="eam-wifi-command-agent"]
/system script add name="eam-wifi-command-agent" policy=ftp,read,write,test source={
  # EAM-WIFI MikroTik command agent
  # RouterOS 7.x. Keep the existing router ID and token.
  # Replace ONLY the token placeholder below with the token already stored in
  # /system script eam-wifi-heartbeat. Do not generate a new token.
  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local token "REPLACE_WITH_EXISTING_ROUTER_TOKEN_64_HEX"
  :local payload ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\"}")
  :local response [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/checkin" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
  :local result [:deserialize from=json value=($response->"data")]
  :foreach command in=($result->"commands") do={
    :local commandId ($command->"id")
    :local commandType ($command->"command_type")
    :local payload ($command->"payload")
    :local ok true
    :local err ""
    :onerror applyError in={
      :local voucherId ($payload->"voucher_id")
      :if ($commandType="voucher_upsert") do={
        :local username ($payload->"username")
        :local password ($payload->"password")
        :local timeMode ($payload->"time_mode")
        :local limit "0s"
        :if ($timeMode="uptime") do={
          :local seconds ($payload->"included_seconds")
          :set limit ($seconds . "s")
        }
        :local existing [/ip hotspot user find where comment=$voucherId]
        :if ([:len $existing]=0) do={
          /ip hotspot user add name=$username password=$password server=all profile=default limit-uptime=$limit comment=$voucherId
        } else={
          :local existingId [:pick $existing 0]
          /ip hotspot user set $existingId name=$username password=$password limit-uptime=$limit disabled=no
        }
      } else={
        :if ($commandType="voucher_disable") do={
          :local matches [/ip hotspot user find where comment=$voucherId]
          :foreach userId in=$matches do={
            :local username [/ip hotspot user get $userId name]
            /ip hotspot active remove [/ip hotspot active find where user=$username]
            /ip hotspot user disable $userId
          }
        } else={
          :if ($commandType="voucher_remove") do={
            /ip hotspot user remove [/ip hotspot user find where comment=$voucherId]
          } else={
            :error "unknown_command_type"
          }
        }
      }
    } do={
      :set ok false
      :set err $applyError
    }
    :local ackBody [:serialize to=json value={router_id=$routerId;token=$token;command_id=$commandId;ok=$ok;error=$err} options=json.no-string-conversion]
    :local ackResponse [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/commands/ack" http-method=post http-header-field="Content-Type: application/json" http-data=$ackBody check-certificate=yes output=user as-value]
    :log info ("EAM-WIFI command ".$commandId." result=".$ok)
  }
}
/system scheduler add name="eam-wifi-command-agent" interval=1m policy=ftp,read,write,test on-event="/system script run eam-wifi-command-agent"
/system script run eam-wifi-command-agent
