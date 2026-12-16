@echo off
cd /d "%~dp0"
title Pro CV Builder - Installing Dependencies
echo ========================================================
echo   Pro CV Builder - Python Environment Setup
echo ========================================================
echo.

set "PY_CMD="
where python >nul 2>&1
if not errorlevel 1 (
    python --version >nul 2>&1
    if not errorlevel 1 set "PY_CMD=python"
)

if defined PY_CMD goto :found_python

where py >nul 2>&1
if not errorlevel 1 (
    py -3 --version >nul 2>&1
    if not errorlevel 1 set "PY_CMD=py -3"
)

if defined PY_CMD goto :found_python

echo [ERROR] Python is not installed or not in PATH!
echo Please install Python 3.9+ from https://www.python.org/downloads/
echo Make sure to check "Add Python to PATH" during installation.
echo.
pause
exit /b 1

:found_python
echo Found Python command: %PY_CMD%
%PY_CMD% --version
echo.

if exist ".venv\Scripts\python.exe" goto :venv_ready
echo [1/3] Creating Python virtual environment in .venv ...
%PY_CMD% -m venv .venv
if errorlevel 1 (
    echo [ERROR] Failed to create virtual environment!
    echo.
    pause
    exit /b 1
)
goto :install_deps

:venv_ready
echo [1/3] Virtual environment already exists.

:install_deps
echo [2/3] Upgrading pip...
".venv\Scripts\python.exe" -m pip install --upgrade pip

echo [3/3] Installing requirements from requirements.txt...
".venv\Scripts\python.exe" -m pip install -r requirements.txt

if errorlevel 1 (
    echo.
    echo [ERROR] Failed to install dependencies. Check your internet connection.
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================================
echo   Installation completed successfully!
echo   Double-click "run.bat" to start the application.
echo ========================================================
echo.
pause