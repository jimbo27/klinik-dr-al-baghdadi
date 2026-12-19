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
if grep -qiE "uncaught|ReferenceError|TypeError|SyntaxError" dev.log; then echo "Errors in the server log:"; grep -iE "uncaught|ReferenceError|TypeError|SyntaxError" dev.log | head -20; CODE=1; fi
exit $CODE
