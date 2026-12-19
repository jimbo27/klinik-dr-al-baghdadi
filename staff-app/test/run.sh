#!/usr/bin/env bash
# Runs the smoke test against a local copy of the staff app. Usage: bash staff-app/test/run.sh
set -euo pipefail
cd "$(dirname "$0")"
node make-test-worker.mjs
rm -rf .state && mkdir -p .state
WR="${WRANGLER:-npx --yes wrangler@3.114.17}"
$WR dev -c wrangler.test.toml --port 8799 --ip 127.0.0.1 --test-scheduled --persist-to .state > dev.log 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null || true' EXIT
for i in $(seq 1 90); do curl -s -o /dev/null http://127.0.0.1:8799/api/version && break; sleep 1; done
CODE=0; BASE=http://127.0.0.1:8799 node smoke.mjs || CODE=$?
# restore test: rebuild a fresh database from the backup the app just made, and compare row counts
if [ -f .state/backup.json.gz ]; then
  node restore.mjs .state/backup.json.gz .state/restore.sql
  rm -rf .restore
  $WR d1 execute kehadiran-test -c wrangler.test.toml --local --persist-to .restore --file .state/restore.sql > restore.log 2>&1 || { echo "FAIL restore: the backup could not be loaded"; tail -20 restore.log; CODE=1; }
  node -e '
    const want = require("./.state/restore.sql.counts.json");
    const { execSync } = require("child_process");
    let bad = 0;
    for (const [t, n] of Object.entries(want)) { if (t === "total") continue;
      const out = execSync(`'"$WR"' d1 execute kehadiran-test -c wrangler.test.toml --local --persist-to .restore --json --command "SELECT COUNT(*) AS n FROM \"${t}\""`, { encoding: "utf8" });
      const got = JSON.parse(out.slice(out.indexOf("[")))[0].results[0].n;
      if (got !== n) { bad++; console.log("  FAIL restore " + t + ": " + got + " rows, backup had " + n); }
    }
    console.log(bad ? "  FAIL restore test" : "  ok   restore test: every table restored with the same number of rows");
    process.exit(bad ? 1 : 0);' || CODE=1
fi
if grep -qiE "uncaught|ReferenceError|TypeError|SyntaxError" dev.log; then echo "Errors in the server log:"; grep -iE "uncaught|ReferenceError|TypeError|SyntaxError" dev.log | head -20; CODE=1; fi
exit $CODE
