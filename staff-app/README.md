# Staff app: attendance + leave

Live at https://staff.klinikalbaghdadi.com (Cloudflare Worker `klinik-kehadiran`, D1 database `kehadiran`).

- `/` attendance (clock in/out), `/admin` attendance admin, `/leave` leave app (same staff code + PIN; approvals use the admin login).
- `worker.js` is the deployed bundle. `leave-src/` holds the leave module sources and `build.py`, which rebuilds `worker.js` from `worker.original.js` (the attendance-only bundle from 24 Nov 2026).
- Pushing to this branch deploys through GitHub Actions. It needs the repository secret `CLOUDFLARE_API_TOKEN` (Cloudflare template "Edit Cloudflare Workers").
