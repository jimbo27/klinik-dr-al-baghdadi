# Staff app (Klinik Dr. Al Baghdadi)

Live at https://staff.klinikalbaghdadi.com. Cloudflare Worker `klinik-kehadiran`, D1 database `kehadiran`, R2 bucket `klinik-staff-docs`.

Attendance (clock in/out with clinic Wi-Fi, GPS and reception-code checks), leave, roster, payroll and payslips, staff documents, notifications, monthly report, backups and privacy, for the clinic's staff and its manager.

## Layout

| Path | What it is |
|---|---|
| `server/NN-*.js` | Server code, one file per part, joined in file-name order. `00-prelude.js` comes first, `28-worker.js` (routing and the scheduled jobs) last. |
| `web/` | Files the app serves. `web/app/NN-*.js` are joined into `app.js` (the staff and manager app). `web/assets.json` lists what is served. `__VERSION__` is replaced by the build stamp. |
| `build.mjs` | Builds `worker.js` from `server/` and `web/`. |
| `worker.js` | The one file Cloudflare runs. Never edit it by hand. |
| `wrangler.toml` | Bindings (D1 `DB`, R2 `DOCS`, email `MAIL` and `STAFF_MAIL`), the 3 scheduled jobs and Workers Logs. The secret `ADMIN_PEPPER` is created once by the deploy workflow. |
| `test/` | `unit.mjs` (pay, leave, hours, dates), `smoke.mjs` + `run.sh` (the whole app on a fresh local copy), `restore.mjs` (proves a backup can be loaded back). |

## Making a change

1. Edit files in `server/` or `web/`.
2. `node staff-app/build.mjs` to rebuild `worker.js`.
3. `node --test staff-app/test/unit.mjs` and `bash staff-app/test/run.sh` (needs Node 20; uses Wrangler 3.114.17).
4. Push to the `staff-app-deploy` branch. GitHub Actions checks that `worker.js` matches the sources, runs the unit tests, the smoke test and the restore test, and only then deploys.

## Scheduled jobs (Malaysia time)

- 3:17am: move documents to R2, nightly backup to R2 (last 30 kept) and email, delete records past the retention period, check published payslips are still right, error digest.
- 10:30pm: remind anyone still clocked in.
- 9:07am on the 1st: monthly staff report email.
