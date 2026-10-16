#!/usr/bin/env bash
set -e

# ─────────────────────────────────────────────────────────
#  Website Portfolio — Development Startup Script (Unix)
#  Starts Vite dev server on http://localhost:3000
#  Usage: ./dev.sh
# ─────────────────────────────────────────────────────────

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo "============================================================"
echo "  Lawrence Ramirez - Website Portfolio (Development Mode)"
echo "============================================================"

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing dependencies..."
    npm install
fi

echo "[INFO] Starting Vite dev server on http://localhost:3000 ..."
npm run dev
