# MUHIBU legacy Hotspot voucher snapshot for RouterOS 7.20+
# Reads existing credentials from eam-wifi-heartbeat.
# Imports EAM* legacy accounts (excluding MUHIBU-native EAM-* usernames).
# Read-only on MikroTik: does not alter users, passwords, uptime, limits or sessions.

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
:local heartbeatId ""
:foreach scriptId in=[/system script find] do={
  :if ([/system script get $scriptId name]="eam-wifi-heartbeat") do={ :set heartbeatId $scriptId }
}
:if ($heartbeatId="") do={ :log error "MUHIBU legacy sync: heartbeat script missing"; :return }
:local heartbeatSource [/system script get $heartbeatId source]
:local tokenMarker ":local token \""
:local tokenStart [:find $heartbeatSource $tokenMarker]
:if ([:typeof $tokenStart]="nil") do={ :log error "MUHIBU legacy sync: token marker missing"; :return }
:set tokenStart ($tokenStart + 14)
:local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
:if ([:typeof $tokenEnd]="nil") do={ :log error "MUHIBU legacy sync: token end missing"; :return }
:local token [:pick $heartbeatSource $tokenStart $tokenEnd]
:if ([:len $token]!=64) do={ :log error "MUHIBU legacy sync: invalid token"; :return }

:local records ""
:local first true
:local count 0
:local skippedPassword 0
:local skippedPackage 0
:foreach userId in=[/ip hotspot user find] do={
  :local username [/ip hotspot user get $userId name]
  :if (([:pick $username 0 3]="EAM") && ([:pick $username 0 4]!="EAM-") && ([:len $username]!=13) && ($username!="default-trial")) do={
    :local password [/ip hotspot user get $userId password]
    :local quota [:tostr [/ip hotspot user get $userId limit-uptime]]
    :local usedRaw [:tostr [/ip hotspot user get $userId uptime]]
    :local usedNs [:tonsec [:totime $usedRaw]]
    :local used [:tonum ($usedNs / 1000000000)]
    :local amount 0
    :local included 0
    :if (($quota="2h") || ($quota="2:00:00") || ($quota="02:00:00")) do={ :set amount 200; :set included 7200 }
    :if (($quota="3h") || ($quota="3:00:00") || ($quota="03:00:00")) do={ :set amount 300; :set included 10800 }
    :if (($quota="6h") || ($quota="6:00:00") || ($quota="06:00:00")) do={ :set amount 500; :set included 21600 }
    :if (($quota="10h") || ($quota="10:00:00")) do={ :set amount 800; :set included 36000 }
    :if (($quota="1d") || ($quota="24h") || ($quota="1d 00:00:00") || ($quota="1d00:00:00")) do={ :set amount 1000; :set included 86400 }
    :if ($included>0) do={
      :if ($password="") do={ :set skippedPassword ($skippedPassword+1) } else={
        :local activeIds [/ip hotspot active find where user=$username]
        :local activeTime "0s"
        :local activeJson "false"
        :local mac ""
        :if ([:len $activeIds]>0) do={
          :local activeId [:pick $activeIds 0]
          :set activeJson "true"
          :local activeRaw [:tostr [/ip hotspot active get $activeId uptime]]
          :local activeNs [:tonsec [:totime $activeRaw]]
          :set activeTime [:tostr [:tonum ($activeNs / 1000000000)]]
          :set mac [/ip hotspot active get $activeId mac-address]
        }
        :if ($count>=100) do={ :log warning "MUHIBU legacy sync: batch limit 100 reached"; :break }
        :if (!$first) do={ :set records ($records . ",") }
        :set first false
        :local jUser [:serialize to=json value=$username]
        :local jPass [:serialize to=json value=$password]
        :local jMac [:serialize to=json value=$mac]
        :set records ($records . \"{\\\"username\\\":\" . $jUser . \",\\\"password\\\":\" . $jPass . \",\\\"amount_tzs\\\":\" . $amount . \",\\\"included_seconds\\\":\" . $included . \",\\\"used_seconds\\\":\" . $used . \",\\\"active_session_uptime_seconds\\\":\" . $activeTime . \",\\\"is_currently_active\\\":\" . $activeJson . \",\\\"mac_address\\\":\" . $jMac . \"}\")
        :set count ($count+1)
      }
    } else={ :set skippedPackage ($skippedPackage+1) }
  }
}
:log info ("MUHIBU legacy scan: candidates=" . $count . " skipped_no_password=" . $skippedPassword . " skipped_package=" . $skippedPackage)
:if ($count>0) do={
  :local payload ("{\"router_id\":\"" . $routerId . "\",\"token\":\"" . $token . "\",\"vouchers\":[" . $records . "]}")
  :do {
    :local response [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/vouchers/import" http-method=post http-header-field="Content-Type: application/json" http-data=$payload check-certificate=yes output=user as-value]
    :local responseData ($response->"data")
    :if (($response->"status")!="finished") do={ :log warning ("MUHIBU legacy HTTP status: " . ($response->"status")); :error "http_request_failed" }
    :local parsed [:deserialize from=json value=$responseData]
    :if (($parsed->"ok")!=true) do={ :log warning ("MUHIBU legacy API rejected: " . $responseData); :error "api_rejected_snapshot" }
    :log info ("MUHIBU legacy voucher sync: imported=" . ($parsed->"imported_count"))
  } on-error={ :log warning "MUHIBU legacy voucher sync failed; existing RouterOS accounts were not changed (see preceding error)" }
} else={ :log warning "MUHIBU legacy sync: no eligible records; see scan counts above" }

:if ([:len [/system scheduler find where name="eam-wifi-legacy-sync"]]=0) do={
  /system scheduler add name="eam-wifi-legacy-sync" interval=5m policy=ftp,read,write,test on-event="/import file-name=flash/eam-wifi-legacy-sync-v3.rsc"
} else={
  /system scheduler set [find where name="eam-wifi-legacy-sync"] on-event="/import file-name=flash/eam-wifi-legacy-sync-v3.rsc"
}
