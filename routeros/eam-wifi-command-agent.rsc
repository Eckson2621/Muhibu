# EAM-WIFI RouterOS 7 command agent installer
# Keeps the existing router ID, heartbeat script and token.
# Does not replace the heartbeat script or alter active hotspot sessions during install.

:local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"

/system scheduler remove [find name="eam-wifi-command-agent-v2"]
/system script remove [find name="eam-wifi-command-agent-v2"]

/system script add name="eam-wifi-command-agent-v2" policy=ftp,read,write,test source={
  # Prevent overlapping runs (scheduler + manual run).
  :if ([/system script job print count-only as-value where script=[:jobname]] > 1) do={
    :log warning "EAM-WIFI agent: another run is already active"
    :return false
  }

  :local routerId "591a63da-3c86-4ec7-ad1d-404f91a7f587"
  :local heartbeatId ""
  :foreach scriptId in=[/system script find] do={
    :if ([/system script get $scriptId name]="eam-wifi-heartbeat") do={
      :set heartbeatId $scriptId
    }
  }
  :if ($heartbeatId="") do={
    :log error "EAM-WIFI agent: existing heartbeat script not found"
    :return false
  }

  :local heartbeatSource [/system script get $heartbeatId source]
  :local tokenMarker ":local token \""
  :local tokenStart [:find $heartbeatSource $tokenMarker]
  :if ([:typeof $tokenStart]="nil") do={
    :log error "EAM-WIFI agent: token declaration not found"
    :return false
  }
  :set tokenStart ($tokenStart + 14)
  :local tokenEnd [:find $heartbeatSource "\"" $tokenStart]
  :if ([:typeof $tokenEnd]="nil") do={
    :log error "EAM-WIFI agent: token terminator not found"
    :return false
  }
  :local token [:pick $heartbeatSource $tokenStart $tokenEnd]
  :if ([:len $token]!=64) do={
    :log error "EAM-WIFI agent: stored token has invalid length"
    :return false
  }

  # Check in and safely catch network/TLS/HTTP errors.
  :local checkinResult ""
  :local checkinError ""
  :local checkinFailed [:onerror e in={
    :set checkinResult [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/checkin" http-method=post http-header-field="Content-Type: application/json" http-data=("{\"router_id\":\"".$routerId."\",\"token\":\"".$token."\"}") check-certificate=yes output=user as-value]
  } do={
    :set checkinError $e
  }]
  :if ($checkinFailed) do={
    :log warning ("EAM-WIFI agent: check-in failed: ".$checkinError)
    :return false
  }
  :if (($checkinResult->"status")!="finished") do={
    :log warning "EAM-WIFI agent: check-in did not finish"
    :return false
  }

  :local result
  :local decodeError ""
  :local decodeFailed [:onerror e in={
    :set result [:deserialize from=json value=($checkinResult->"data")]
  } do={
    :set decodeError $e
  }]
  :if ($decodeFailed) do={
    :log error ("EAM-WIFI agent: invalid check-in JSON: ".$decodeError)
    :return false
  }

  :local commands ($result->"commands")
  :if ([:typeof $commands]!="array") do={
    :log warning "EAM-WIFI agent: response has no valid commands array"
    :return false
  }

  :foreach command in=$commands do={
    :local commandId ($command->"id")
    :local commandType ($command->"command_type")
    :local commandPayload ($command->"payload")
    :local commandOk true
    :local commandError ""
    :local voucherId ($commandPayload->"voucher_id")

    :if ([:typeof $commandId]!="str" || [:len $commandId]!=36 || [:typeof $voucherId]!="str" || [:len $voucherId]!=36) do={
      :set commandOk false
      :set commandError "invalid_command_payload"
    } else={
      :local executionFailed [:onerror e in={
        :if ($commandType="voucher_upsert") do={
          :local username ($commandPayload->"username")
          :local password ($commandPayload->"password")
          :local timeMode ($commandPayload->"time_mode")
          :if ([:typeof $username]!="str" || [:len $username]<1 || [:typeof $password]!="str" || [:len $password]<1) do={
            :error "voucher_credentials_missing"
          }

          :local limit "0s"
          :if ($timeMode="uptime") do={
            :local seconds ($commandPayload->"included_seconds")
            :if ([:typeof $seconds]="nil" || $seconds<=0) do={
              :error "invalid_included_seconds"
            }
            :set limit ($seconds."s")
          } else={
            :if ($timeMode!="calendar") do={
              :error "invalid_voucher_time_mode"
            }
          }

          :local voucherComment ("EAM-WIFI:" . $voucherId)
          :local existing [/ip hotspot user find where comment=$voucherComment]
          :if ([:len $existing]=0) do={ :set existing [/ip hotspot user find where comment=$voucherId] }
          # Adopt an older imported user by exact username to avoid duplicate-name failures.
          :if ([:len $existing]=0) do={ :set existing [/ip hotspot user find where name=$username] }
          :if ([:len $existing]=0) do={
            /ip hotspot user add name=$username password=$password server=all profile=default limit-uptime=$limit comment=$voucherComment
          } else={
            # Preserve existing password, uptime counters, limits and active state.
            :local existingId [:pick $existing 0]
            /ip hotspot user set $existingId comment=$voucherComment
          }
        } else={
          :if ($commandType="voucher_disable") do={
            :local voucherComment ("EAM-WIFI:" . $voucherId)
            :local matches [/ip hotspot user find where comment=$voucherComment]
            :if ([:len $matches]=0) do={ :set matches [/ip hotspot user find where comment=$voucherId] }
            :local legacyUsername ($commandPayload->"username")
            :if ([:len $matches]=0 && [:typeof $legacyUsername]="str" && [:len $legacyUsername]>0) do={ :set matches [/ip hotspot user find where name=$legacyUsername] }
            :foreach userId in=$matches do={
              :local username [/ip hotspot user get $userId name]
              :local activeIds [/ip hotspot active find where user=$username]
              :if ([:len $activeIds]>0) do={ /ip hotspot active remove $activeIds }
              :local cookieIds [/ip hotspot cookie find where user=$username]
              :if ([:len $cookieIds]>0) do={ /ip hotspot cookie remove $cookieIds }
              /ip hotspot user disable $userId
            }
          } else={
            :if ($commandType="voucher_remove") do={
              :local removeComment ("EAM-WIFI:" . $voucherId)
              :local removeMatches [/ip hotspot user find where comment=$removeComment]
              :if ([:len $removeMatches]=0) do={ :set removeMatches [/ip hotspot user find where comment=$voucherId] }
              :local legacyUsername ($commandPayload->"username")
              :if ([:len $removeMatches]=0 && [:typeof $legacyUsername]="str" && [:len $legacyUsername]>0) do={ :set removeMatches [/ip hotspot user find where name=$legacyUsername] }
              # Remove each matching record individually; RouterOS does not
              # reliably accept a multi-ID variable as a remove argument.
              :foreach removeId in=$removeMatches do={
                :local removeName [/ip hotspot user get $removeId name]
                :local removeActive [/ip hotspot active find where user=$removeName]
                :foreach activeId in=$removeActive do={
                  /ip hotspot active remove $activeId
                }
                :local removeCookies [/ip hotspot cookie find where user=$removeName]
                :foreach cookieId in=$removeCookies do={
                  /ip hotspot cookie remove $cookieId
                }
                /ip hotspot user remove $removeId
              }
            } else={
              :error "unknown_command_type"
            }
          }
        }
      } do={
        :set commandOk false
        :set commandError $e
      }]
    }

    # Acknowledge only after execution. If this HTTP call fails, the command
    # remains pending and will be safely retried on the next check-in.
    :local okJson "true"
    :if (!$commandOk) do={ :set okJson "false" }
    :local safeError "null"
    :if (!$commandOk) do={
      :set safeError [:serialize value=$commandError to=json]
    }
    :local ackBody ("{\"router_id\":\"".$routerId."\",\"token\":\"".$token."\",\"command_id\":\"".$commandId."\",\"ok\":".$okJson.",\"error\":".$safeError."}")
    :local ackError ""
    :local ackFailed [:onerror e in={
      :local ackResult [/tool fetch url="https://muhibu.eckson.workers.dev/api/router/commands/ack" http-method=post http-header-field="Content-Type: application/json" http-data=$ackBody check-certificate=yes output=user as-value]
      :if (($ackResult->"status")!="finished") do={ :error "ack_request_not_finished" }
    } do={
      :set ackError $e
    }]
    :if ($ackFailed) do={
      :log warning ("EAM-WIFI agent: acknowledgement pending for ".$commandId.": ".$ackError)
    } else={
      :if ($commandOk) do={
        :log info ("EAM-WIFI agent: command completed ".$commandId)
      } else={
        :log error ("EAM-WIFI agent: command failed ".$commandId." (".$commandError.")")
      }
    }
  }
}

/system scheduler add name="eam-wifi-command-agent-v2" interval=30s policy=ftp,read,write,test on-event="/system script run eam-wifi-command-agent-v2"
# Retire both older pollers only after the replacement script and scheduler exist.
/system scheduler remove [find name="eam-wifi-agent"]
/system scheduler remove [find name="eam-wifi-command-agent"]
/system script remove [find name="eam-wifi-agent"]
/system script remove [find name="eam-wifi-command-agent"]
/system script run eam-wifi-command-agent-v2
