# EAM-WIFI MikroTik Captive Portal

This folder contains the first RouterOS Hotspot login-page template for EAM-WIFI.

## What it does
- Displays a responsive Swahili EAM-WIFI voucher login page.
- Submits new `EAM` + 10-character codes and legacy `EAM-XXXXXXXX-XXXXXXXX` codes as both Hotspot username and password.
- Supports RouterOS HTTP-CHAP when the standard MikroTik \`md5.js\` file is present.
- Displays RouterOS session status and logout link.

## Install on MikroTik
1. Back up the existing Hotspot HTML directory before changing anything.
2. In WinBox, open **Files** and locate the router's Hotspot HTML directory (commonly \`hotspot\`).
3. Upload \`login.html\` and \`status.html\` from this folder into that directory, replacing the matching files only after backup.
4. Keep the router's original \`md5.js\` file in the same Hotspot directory. The login template uses it for HTTP-CHAP.
5. Confirm the Hotspot server profile points to the correct HTML directory.
6. Test with one newly generated EAM-WIFI voucher before serving customers.

## Important compatibility note
The one-field voucher form sends the same code as username and password. This matches the current EAM-WIFI voucher generator. Older imported vouchers only work if their MikroTik username and password are identical. If an older voucher uses a different password, it needs a separate username/password login or a controlled migration.

## Security and rollout
- Do not enable PAP just to make the page work. Keep the router's existing secure Hotspot authentication methods.
- Do not delete the original Hotspot files until the new page has been tested.
- This folder is a RouterOS upload package. It is not served automatically by the Cloudflare Worker and does not itself configure the MikroTik router.


## EAM-WIFI session tracking (Router 1)
- `eam-config.js` identifies the registered router and the EAM-WIFI API. It contains no router pairing token or service-role key.
- New EAM-WIFI voucher codes are validated against Supabase before MikroTik receives the login credentials.
- The browser device token is random and stored locally on the customer device; the session ID is stored after activation.
- The status popup sends a heartbeat every 45 seconds and closes the EAM-WIFI session when the customer uses the logout link.
- New codes use `EAM` followed by 10 unhyphenated characters. Existing `EAM-XXXXXXXX-XXXXXXXX` codes remain API-compatible; other legacy formats continue to use MikroTik's direct login path.
- Keep the MikroTik Hotspot status popup enabled so the status page remains open while the customer is connected. RouterOS `limit-uptime` remains the local enforcement mechanism for uptime packages.
- For another router, generate a matching `eam-config.js` with that router's registered UUID. Do not reuse Router 1's UUID on a different router.
- This browser heartbeat is an additional usage/session record; it is not a substitute for verifying RouterOS active-user state. Test with a single voucher before customer rollout.


## Router command-sync update
The EAM-WIFI dashboard now validates the longer command-sync script and shows **Sasisha amri za MikroTik** for an already-online router. This action rotates the router pairing token. It must only be used when ready to install the newly generated `.rsc` on that same router; the previous token stops working immediately after rotation. Do not generate the update and leave the old script installed. After import, verify the router returns online and the queued voucher commands change from pending to acknowledged in the dashboard/Supabase before giving vouchers to customers.


## Customer captive-portal payment flow
- Customers select a package, then choose **Lipa kwa simu** or **Cash mkononi**.
- Mobile payment displays the amount and Airtel Lipa instructions, asks for the payer's phone number, and saves the request server-side using a random browser request token. The customer then waits for manual payment verification and a voucher sent by SMS/WhatsApp.
- Cash customers go directly to voucher entry without mobile-payment instructions or a phone-number form.
- The portal restores a saved mobile-payment request when the same browser storage remains available. Clearing browser site data removes the local recovery token.
- Expired vouchers display **Vocha hii imeisha muda.** and offer a route back to package selection.
- Cloudflare Worker deploy does not upload these files to MikroTik. Back up the Hotspot directory, then manually replace `login.html` and `status.html` in the router's Hotspot directory. Keep `eam-config.js`, `md5.js`, and the other existing assets unless a separate change explicitly says otherwise.


## RouterOS disconnect detection
- The paired heartbeat sends an active-session snapshot every minute even when the active-user list is empty. This empty snapshot is required to stamp a voucher's disconnect time after a customer leaves without pressing Logout.
- The separate active-sync script also posts the full active list every 30 seconds. The database pauses matching voucher sessions only from an authenticated, fresh RouterOS snapshot; a returning same-device session resumes after RouterOS confirms the user is active again.
- After changing the generated heartbeat, refresh the pairing script on MikroTik so the router sends empty snapshots too.


## Router update without rotating the pairing token
- If the router's active-sync scheduler is missing or old, import `routeros/eam-wifi-active-sync.rsc`. It reads the existing token from `eam-wifi-heartbeat`, sends the complete active-user list every 30 seconds including an empty list, and does not rotate the pairing token.
- The Worker now reads new voucher usage from `voucher_sessions` and matches usernames using `voucher_code`, so the new unhyphenated code format remains visible even before the older usage-sync script is refreshed.

- If the command-agent script on MikroTik is older, re-import `routeros/eam-wifi-command-agent.rsc` as well. It reads the current token from the existing heartbeat script and supports both UUID comment formats plus username fallback for imported legacy vouchers; it does not rotate the pairing token.

- The one-time legacy import endpoint skips both native MUHIBU code formats (`EAM` plus 10 characters and the old `EAM-XXXXXXXX-XXXXXXXX`) so native vouchers are not duplicated into the legacy table.
