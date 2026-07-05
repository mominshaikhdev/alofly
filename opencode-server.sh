set -euo pipefail

PORT="${1:-4096}"
PID_FILE="/tmp/opencode-server.pid"

if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
    echo "[opencode] Server already running on port $PORT (PID: $(cat "$PID_FILE"))"
    echo "[opencode] Attach with: opencode run --attach http://localhost:$PORT \"your prompt\""
    echo "[opencode] Or use:    ./opencode-attach.sh"
    exit 0
fi

rm -f "$PID_FILE"

echo "[opencode] Starting server on port $PORT ..."
opencode serve --port "$PORT" &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"

echo "[opencode] Server started (PID: $SERVER_PID)"
echo "[opencode] Attach with: opencode run --attach http://localhost:$PORT \"your prompt\""
echo "[opencode] Or use:    ./opencode-attach.sh"
echo "[opencode] Stop with: kill $SERVER_PID"
