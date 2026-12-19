# Staff app: attendance + leave (Klinik Dr. Al Baghdadi)

Live at https://staff.klinikalbaghdadi.com (Cloudflare Worker `klinik-kehadiran`, D1 database `kehadiran`).

- `/` one staff app (Bahasa Melayu / English): clock in/out on Home, leave balances, apply, urgent leave, requests, documents, team calendar, PIN change, install on phone. `/leave` opens the same app.
- Manager pages inside the app (admin login): approvals with quick approve on Home, monthly attendance + leave report with CSV, staff leave entitlements, leave settings and public holidays.
- `/admin` attendance admin. Login is 2-step: password, then a 6-digit code emailed to the clinic Gmail (`RESET_TO`). "Lupa kata laluan?" emails a single-use reset link.
- `worker.js` is the deployed bundle, built by `src/build2.py` from `src/worker.original.js` (the attendance-only bundle of 24 Nov 2026) plus the sources in `src/`.
- Bindings: D1 `DB`, send_email `MAIL`, plain_text `RESET_TO`. Compatibility date 2024-11-01.

## Tests

Every push to `staff-app-deploy` first runs `staff-app/test/run.sh`: it starts a local copy of the app on a fresh, empty database (emails stubbed out) and checks pages, log-ins, clock in, leave, documents, roster, payroll and payslips, the monthly report, backup, notifications, the reception code and the scheduled jobs. The deploy only runs if every check passes.

Run it yourself with `bash staff-app/test/run.sh` (needs Node 20).
