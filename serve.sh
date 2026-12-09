#!/usr/bin/env bash
# Serve the app gallery on a free localhost port and open the index.
set -euo pipefail
cd "$(dirname "$0")"

PORT="${1:-8831}"
while ss -ltn 2>/dev/null | grep -q "127.0.0.1:$PORT "; do
  PORT=$((PORT + 1))
done

LOG="${TMPDIR:-/tmp}/app-gallery-$PORT.log"
nohup python3 -m http.server "$PORT" --bind 127.0.0.1 >"$LOG" 2>&1 &
PID=$!

for _ in $(seq 1 40); do
  if ss -ltn 2>/dev/null | grep -q "127.0.0.1:$PORT "; then break; fi
  sleep 0.1
done

URL="http://127.0.0.1:$PORT/"
echo "serving $URL (pid $PID, log $LOG)"
xdg-open "$URL" >/dev/null 2>&1 || echo "open $URL in a browser"
