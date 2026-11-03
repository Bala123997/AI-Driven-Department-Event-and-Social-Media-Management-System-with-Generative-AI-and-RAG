@echo off
REM KARE CSE Social Platform - Auto Startup
REM This batch file starts the entire application with one click

cls
echo.
echo ========================================
echo  KARE CSE Social Platform
echo  Starting API + Dev Server...
echo ========================================
echo.

REM Change to the directory containing this launcher
cd /d "%~dp0"

REM Check if MySQL is running
echo Checking MySQL service...
powershell -Command "Start-Service 'MySQL80' -ErrorAction SilentlyContinue"

REM Start the application
npm run start

REM Keep window open if there's an error
pause
