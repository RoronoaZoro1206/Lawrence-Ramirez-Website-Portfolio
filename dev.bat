@echo off
setlocal

:: ─────────────────────────────────────────────────────────
::  Website Portfolio — Development Startup Script (Windows)
::  Starts Vite dev server on http://localhost:3000
::  Usage: dev.bat
:: ─────────────────────────────────────────────────────────

set "ROOT_DIR=%~dp0"

echo ============================================================
echo   Lawrence Ramirez - Website Portfolio (Development Mode)
echo ============================================================

:: 1. Check node_modules
if not exist "%ROOT_DIR%node_modules" (
    echo [INFO] Installing dependencies...
    pushd "%ROOT_DIR%"
    call npm install
    popd
)

:: 2. Clean up any existing process on port 3000 and 5173
echo [INFO] Freeing port 3000 and 5173...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5173" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

:: 3. Start Vite dev server in a new window
echo [INFO] Starting Vite development server on http://localhost:3000 ...
start "Website Portfolio Dev" cmd /c "cd /d "%ROOT_DIR%" && npm run dev"

:: 4. Wait briefly and open browser
timeout /t 2 /nobreak >nul
echo [INFO] Opening browser at http://localhost:3000 ...
start "" "http://localhost:3000"

echo.
echo ============================================================
echo   Portfolio Dev Server  -^>  http://localhost:3000
echo ============================================================
echo   Close the opened CLI window to stop the server.
echo.

endlocal
