# EAM-WIFI RouterOS 7 command agent installer
# Reuses the token already stored in /system script eam-wifi-heartbeat.
# Does not rotate the token or replace the heartbeat script.

/system scheduler remove [find name="eam-wifi-command-agent"]
/system script remove [find name="eam-wifi-command-agent"]
/system script add name="eam-wifi-command-agent" policy=ftp,read,write,test source={
  # EAM-WIFI MikroTik command agent
  # RouterOS 7.x. Keep the existing router ID and token.
  # Read the existing token locally from the existing heartbeat script.
  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local heartbeatId ""
  :foreach scriptId in=[/system script find] do={
    :if ([/system script get $scriptId name]="eam-wifi-heartbeat") do={ :set heartbeatId $scriptId }
  }
  :if ($heartbeatId="") do={ :error "existing_heartbeat_script_not_found" }
  :local heartbeatSource [/system script get $heartbeatId source]
  :local tokenMarker ":local token \""
  :local tokenStart [:find $heartbeatSource $tokenMarker]
  :if ([:typeof $tokenStart]="nil") do={ :error "existing_token_not_found_in_heartbeat" }
  :set tokenStart ($tokenStart + 14)
  :local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
  :if ([:typeof $tokenEnd]="nil") do={ :error "existing_token_end_not_found" }
  :local token [:pick $heartbeatSource $tokenStart $tokenEnd]
  :if ([:len $token]!=64) do={ :error "existing_token_invalid_length" }
  :local payload ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\"}")
  :local response [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/checkin" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
  :local result [:deserialize from=json value=($response->"data")]
  :foreach command in=($result->"commands") do={
    :local commandId ($command->"id")
    :local commandType ($command->"command_type")
    :local commandPayload ($command->"payload")
    :local ok true
    :local errorText ""
    :onerror applyError in={
      :local voucherId ($commandPayload->"voucher_id")
      :if ($commandType="voucher_upsert") do={
        :local username ($commandPayload->"username")
        :local password ($commandPayload->"password")
        :local timeMode ($commandPayload->"time_mode")
        :local limit "0s"
        :if ($timeMode="uptime") do={
          :local seconds ($commandPayload->"included_seconds")
          :if ([:typeof $seconds]="nil" || $seconds<=0) do={ :error "invalid_included_seconds" }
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
            /ip hotspot cookie remove [/ip hotspot cookie find where user=$username]
            /ip hotspot user disable $userId
          }
        } else={
          :if ($commandType="voucher_remove") do={
            :local removeMatches [/ip hotspot user find where comment=$voucherId]
            :foreach removeId in=$removeMatches do={
              :local removeName [/ip hotspot user get $removeId name]
              /ip hotspot active remove [/ip hotspot active find where user=$removeName]
              /ip hotspot cookie remove [/ip hotspot cookie find where user=$removeName]
              /ip hotspot user remove $removeId
            }
          } else={
            :error "unknown_command_type"
          }
        }
      }
    } do={
      :set ok false
      :set errorText "command_failed"
    }
    :local okJson "true"
    :if (!$ok) do={ :set okJson "false" }
    :local ackBody ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\",\"command_id\":\"" . $commandId . "\",\"ok\":" . $okJson . ",\"error\":\"" . $errorText . "\"}")
    :local ackResponse [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/commands/ack" http-method=post http-header-field="Content-Type: application/json" http-data=$ackBody check-certificate=yes output=user as-value]
    :log info ("EAM-WIFI command ".$commandId." result=".$ok)
  }
}
/system scheduler add name="eam-wifi-command-agent" interval=1m policy=ftp,read,write,test on-event="/system script run eam-wifi-command-agent"
/system script run eam-wifi-command-agent
