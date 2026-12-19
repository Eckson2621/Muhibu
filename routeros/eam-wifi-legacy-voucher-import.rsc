# EAM-WIFI one-time legacy voucher snapshot exporter
# RouterOS 7.20.x. Does not edit, disable, delete, or reset hotspot users.
# Reuses the existing token stored inside eam-wifi-heartbeat.
# Excludes default-trial and sends password only over HTTPS; Worker stores SHA-256 only.

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
:local heartbeatIds [/system script find where name="eam-wifi-heartbeat"]
:if ([:len $heartbeatIds]=0) do={ :error "existing_heartbeat_script_not_found" }
:local heartbeatSource [/system script get [:pick $heartbeatIds 0] source]
:local tokenMarker ":local token \""
:local tokenStart [:find $heartbeatSource $tokenMarker]
:if ([:typeof $tokenStart]="nil") do={ :error "existing_token_not_found_in_heartbeat" }
:set tokenStart ($tokenStart + 14)
:local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
:if ([:typeof $tokenEnd]="nil") do={ :error "existing_token_end_not_found" }
:local token [:pick $heartbeatSource $tokenStart $tokenEnd]
:if ([:len $token]!=64) do={ :error "existing_token_invalid_length" }

:local records {}
:local exported 0
:foreach userId in=[/ip hotspot user find where name~"^EAM"] do={
  :local username [/ip hotspot user get $userId name]
  :if (($username!="default-trial") && ([:len $username]!=13)) do={
    :local password [/ip hotspot user get $userId password]
    :local comment [/ip hotspot user get $userId comment]
    :local limitValue [/ip hotspot user get $userId limit-uptime]
    :local uptimeValue [/ip hotspot user get $userId uptime]
    :local limitSeconds [:tonum ([:tonsec [:totime $limitValue]] / 1000000000)]
    :local usedSeconds [:tonum ([:tonsec [:totime $uptimeValue]] / 1000000000)]
    :local amount 0
    :if ($limitSeconds=7200) do={ :set amount 200 }
    :if ($limitSeconds=10800) do={ :set amount 300 }
    :if ($limitSeconds=21600) do={ :set amount 500 }
    :if ($limitSeconds=36000) do={ :set amount 800 }
    :if ($limitSeconds=86400) do={ :set amount 1000 }
    :if ($amount=0) do={ :error ("unknown_package_for_" . $username) }

    :local activeIds [/ip hotspot active find where user=$username]
    :local isActive false
    :local activeSeconds 0
    :local mac ""
    :if ([:len $activeIds]>0) do={
      :set isActive true
      :foreach activeId in=$activeIds do={
        :local activeUptime [/ip hotspot active get $activeId uptime]
        :set activeSeconds ($activeSeconds + [:tonum ([:tonsec [:totime $activeUptime]] / 1000000000)])
        :if ($mac="") do={ :set mac [/ip hotspot active get $activeId mac-address] }
      }
    }

    :local record {
      username=$username;
      password=$password;
      amount_tzs=$amount;
      included_seconds=$limitSeconds;
      used_seconds=$usedSeconds;
      active_session_uptime_seconds=$activeSeconds;
      is_currently_active=$isActive;
      mac_address=$mac;
      comment=$comment
    }
    :set records ($records, $record)
    :set exported ($exported + 1)
  }
}
:if ($exported=0) do={ :error "no_legacy_customer_vouchers_found" }
:local body {router_id=$routerId;token=$token;vouchers=$records}
:local jsonBody [:serialize to=json value=$body options=json.no-string-conversion]
:local response [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/vouchers/import" http-method=post http-header-field="Content-Type: application/json" http-data=$jsonBody check-certificate=yes output=user as-value]
:local responseData ($response->"data")
:local result [:deserialize from=json value=$responseData]
:if (($result->"ok")!=true) do={ :error ("legacy_import_rejected: " . $responseData) }
:log info ("EAM-WIFI legacy voucher snapshot imported: " . ($result->"imported_count") . " vouchers")
:put ("EAM-WIFI legacy voucher snapshot: " . ($result->"imported_count") . " imported. No hotspot users were changed.")
