# Staff app: attendance + leave

Live at https://staff.klinikalbaghdadi.com (Cloudflare Worker `klinik-kehadiran`, D1 database `kehadiran`).

- `/` attendance (clock in/out), `/admin` attendance admin, `/leave` leave app (same staff code + PIN; approvals use the admin login).
- `worker.js` is the deployed bundle. `leave-src/` holds the leave module sources and `build.py`, which rebuilds `worker.js` from `worker.original.js` (the attendance-only bundle from 24 Nov 2026).
- Pushing to this branch deploys through GitHub Actions. It needs the repository secret `CLOUDFLARE_API_TOKEN` (Cloudflare template "Edit Cloudflare Workers").

Deployed 18 Dec 2026 (version 20261218134453) by uploading `worker.js` through the Cloudflare dashboard session; bindings (D1 `DB`) and compatibility date 2024-11-01 were left unchanged.

Admin password reset (added 18 Dec 2026): "Lupa kata laluan?" on /admin opens /admin/reset, which emails a single-use 30-minute link to the verified clinic address via the `MAIL` send_email binding (`RESET_TO`).
