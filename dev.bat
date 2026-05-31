@echo off
setlocal
cd /d "%~dp0"

echo ========================================
echo  Data Analyst Portfolio - Local Dev
echo ========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Download from: https://nodejs.org/
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm is not installed or not in PATH.
  pause
  exit /b 1
)

echo Node: 
node --version
echo npm: 
npm --version
echo.

if not exist "node_modules\" (
  echo Installing dependencies... (first run only, may take 1-2 minutes)
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install failed.
    echo Tip: If this project is in OneDrive, try moving it to C:\Projects\Portfolio
    pause
    exit /b 1
  )
)

echo.
echo Starting dev server at http://localhost:3000
echo Press Ctrl+C to stop.
echo.

call npm run dev

pause
