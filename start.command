#!/bin/zsh
cd "$(dirname "$0")"
PORT="${DD_STUDY_PORT:-8765}"
URL="http://127.0.0.1:${PORT}"

if lsof -iTCP:"$PORT" -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "Digital Design Study Hub is already running at $URL"
  open "$URL"
  exit 0
fi

(sleep 0.8 && open "$URL") &
exec python3 server.py
