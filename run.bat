@echo off
cd /d "%~dp0"
title Pro CV Builder - Local Server
echo ========================================================
echo   Starting Pro CV Builder on http://127.0.0.1:5000
echo   Press Ctrl+C in this window to stop the server.
echo ========================================================
echo.

if exist ".venv\Scripts\python.exe" goto :start_server
echo [ERROR] Virtual environment not found!
echo Please run "install.bat" first to install dependencies.
echo.
pause
exit /b 1

:start_server
start "" http://127.0.0.1:5000
".venv\Scripts\python.exe" app.py
echo.
pause