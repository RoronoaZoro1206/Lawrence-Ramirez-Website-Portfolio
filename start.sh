#!/usr/bin/env bash
set -e

# ─────────────────────────────────────────────────────────
#  Website Portfolio — Production Preview Startup (Unix)
#  Builds static assets and serves preview on http://localhost:3000
#  Usage: ./start.sh
# ─────────────────────────────────────────────────────────

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo "============================================================"
echo "  Lawrence Ramirez - Website Portfolio (Production Mode)"
echo "============================================================"

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing dependencies..."
    npm install
fi

if [ ! -d "dist" ]; then
    echo "[INFO] Building production assets..."
    npm run build
fi

echo "[INFO] Starting preview on http://localhost:3000 ..."
npm run preview
