# One-step EAM-WIFI / MUHIBU stability installer
# Preserves the existing router identity, heartbeat token, vouchers and active sessions.
# Downloads and imports the two reviewed RouterOS v2 installers in safe order.

:local base "https://raw.githubusercontent.com/Eckson2621/Muhibu/main/routeros/"
:local agentFile "eam-wifi-command-agent-v2.rsc"
:local activeFile "eam-wifi-active-sync-v2.rsc"

:log info "MUHIBU stability installer: downloading command agent"
:do {
  /tool fetch url=($base . "eam-wifi-command-agent.rsc") dst-path=$agentFile check-certificate=yes
} on-error={
  :log error "MUHIBU stability installer: command agent download failed; no existing scripts changed"
  :error "command_agent_download_failed"
}
:if ([:len [/file find where name=$agentFile]] = 0) do={ :error "command_agent_file_missing" }

/import file-name=$agentFile
:delay 2s

:log info "MUHIBU stability installer: downloading Active Hotspot sync"
:do {
  /tool fetch url=($base . "eam-wifi-active-sync.rsc") dst-path=$activeFile check-certificate=yes
} on-error={
  :log error "MUHIBU stability installer: Active Sync download failed; command agent v2 remains installed"
  :error "active_sync_download_failed"
}
:if ([:len [/file find where name=$activeFile]] = 0) do={ :error "active_sync_file_missing" }

/import file-name=$activeFile
:log warning "MUHIBU stability installer: both v2 scripts imported; verify schedulers and next check-ins"
