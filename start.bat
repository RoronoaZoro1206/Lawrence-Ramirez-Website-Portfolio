@echo off
setlocal

:: ─────────────────────────────────────────────────────────
::  Website Portfolio — Production Preview Startup (Windows)
::  Builds static assets and serves preview on http://localhost:3000
::  Usage: start.bat
:: ─────────────────────────────────────────────────────────

set "ROOT_DIR=%~dp0"

echo ============================================================
echo   Lawrence Ramirez - Website Portfolio (Production Mode)
echo ============================================================

:: 1. Check node_modules
if not exist "%ROOT_DIR%node_modules" (
    echo [INFO] Installing dependencies...
    pushd "%ROOT_DIR%"
    call npm install
    popd
)

:: 2. Build if dist does not exist
if not exist "%ROOT_DIR%dist" (
    echo [INFO] Building production assets...
    pushd "%ROOT_DIR%"
    call npm run build
    popd
)

:: 3. Clean up port 3000 and 5173
echo [INFO] Freeing port 3000 and 5173...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5173" ^| find "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

:: 4. Start preview server
echo [INFO] Starting production preview on http://localhost:3000 ...
start "Website Portfolio Preview" cmd /c "cd /d "%ROOT_DIR%" && npm run preview"

:: 5. Open browser
timeout /t 2 /nobreak >nul
echo [INFO] Opening browser at http://localhost:3000 ...
start "" "http://localhost:3000"

echo.
echo ============================================================
echo   Portfolio Live Preview  -^>  http://localhost:3000
echo ============================================================
echo   Close the opened CLI window to stop the server.
echo.

endlocal
