@echo off
setlocal
title Investee - Desktop and mobile
pushd "%~dp0" || (
    echo Could not open the Investee project folder.
    pause
    exit /b 1
)

where.exe node.exe >nul 2>&1 || goto :needs_node
where.exe npm.cmd >nul 2>&1 || goto :needs_node

if not exist "node_modules\.bin\vite.cmd" (
    echo Installing the project dependencies for the first launch...
    call npm.cmd install --no-save --no-audit --no-fund
    if errorlevel 1 goto :failed
)

echo Investee - use only on a trusted private network.
echo.
echo Desktop: Your browser will open automatically. You can also use the Local URL.
echo Phone:   Connect to the same Wi-Fi and open the Network URL below.
echo.
echo Keep this window open while using the site. Press Ctrl+C to stop.
echo.

rem Allow a separate desktop-only Vite session to keep running on port 5173.
call npm.cmd run dev -- --host 0.0.0.0 --port 5174 --open --clearScreen false --bypass-lock
if errorlevel 1 goto :failed
popd
exit /b 0

:needs_node
echo Install Node.js 22.12 or newer with npm, then double-click this file again.
goto :error

:failed
echo Investee could not start. See the message above.

:error
popd
pause
exit /b 1
