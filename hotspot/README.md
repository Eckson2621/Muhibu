# EAM-WIFI MikroTik Captive Portal

This folder contains the first RouterOS Hotspot login-page template for EAM-WIFI.

## What it does
- Displays a responsive Swahili EAM-WIFI voucher login page.
- Submits the voucher code as both Hotspot username and password (matching newly generated EAM-WIFI vouchers).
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
