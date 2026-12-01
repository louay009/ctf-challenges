@echo off
REM The Vault CTF Challenge Setup Script for Windows

echo 🔐 Setting up The Vault CTF Challenge...
echo ================================================

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is required but not installed.
    pause
    exit /b 1
)

echo ✅ Python found

REM Install dependencies
echo 📦 Installing Python dependencies...
pip install -r requirements.txt

if %errorlevel% equ 0 (
    echo ✅ Dependencies installed successfully
) else (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Create data directory
if not exist "data" mkdir data
echo ✅ Data directory created

echo.
echo 🎯 The Vault CTF Challenge Setup Complete!
echo ================================================
echo.
echo To start the challenge:
echo   python app.py
echo.
echo To test exploits:
echo   python exploit_tools.py
echo.
echo To run timing attacks:
echo   python timing_attack.py
echo.
echo To see the complete solution:
echo   python solution.py
echo.
echo Challenge will be available at: http://localhost:5000
echo.
echo Difficulty: ⭐⭐⭐⭐⭐ (Extremely Hard)
echo Flag format: CTF{...}
echo.
echo Good luck! 🍀
pause
