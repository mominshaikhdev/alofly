set -euo pipefail

PORT="${1:-4096}"
PID_FILE="/tmp/opencode-server.pid"

if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
    echo "[opencode] Attaching to server on port $PORT ..."
    shift 2>/dev/null || true

    if [ $# -eq 0 ]; then
        opencode run --attach "http://localhost:$PORT"
    else
        opencode run --attach "http://localhost:$PORT" "$@"
    fi
else
    echo "[opencode] No server running on port $PORT."
    echo "[opencode] Start one first: ./opencode-server.sh $PORT"
    exit 1
fi
