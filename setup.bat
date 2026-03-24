@echo off
REM MERN Portfolio Quick Start Script for Windows
REM This script sets up and starts both frontend and backend

echo.
echo =========================================
echo   MERN Portfolio Setup Script
echo =========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please download Node.js from https://nodejs.org/
    pause
    exit /b
)

echo ✓ Node.js found: 
node --version
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd server
if not exist "node_modules" (
    call npm install
) else (
    echo Backend dependencies already installed
)
cd..
echo.

REM Install frontend dependencies
echo Installing frontend dependencies...
cd client
if not exist "node_modules" (
    call npm install
) else (
    echo Frontend dependencies already installed
)
cd..
echo.

REM Create .env file if it doesn't exist
echo Checking configuration...
if not exist "server\.env" (
    echo Creating .env file from template...
    copy server\.env.example server\.env
    echo Please edit server\.env with your configuration:
    echo - MONGODB_URI
    echo - SMTP credentials (optional)
)
echo.

REM Show next steps
echo =========================================
echo   Setup Complete!
echo =========================================
echo.
echo To start your portfolio:
echo.
echo Terminal 1 - Start Backend:
echo   cd server
echo   npm start
echo.
echo Terminal 2 - Start Frontend:
echo   cd client
echo   npm start
echo.
echo Frontend will open at: http://localhost:3000
echo Backend API at: http://localhost:5000
echo.
echo For more help, see SETUP_GUIDE.md
echo.
pause
