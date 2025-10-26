@echo off
REM BIHER App Development Start Script (Batch)
REM This script starts both the backend API and frontend UI

setlocal enabledelayedexpansion

cls
echo.
echo ================================================
echo 🚀 BIHER College Management System
echo Starting Backend API ^& Frontend UI...
echo ================================================
echo.

REM Check if backend directory exists
if not exist "backend" (
    echo ❌ Backend folder not found!
    exit /b 1
)

REM Check if node_modules exist and install if needed
if not exist "backend\node_modules" (
    echo 📥 Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

if not exist "node_modules" (
    echo 📥 Installing frontend dependencies...
    call npm install
)

echo 🔧 Opening terminals for both servers...
echo.

REM Start backend in a new window
echo 📦 Starting Backend API Server on http://localhost:3000
echo.
start "BIHER Backend API" cmd /k "cd backend && npm run dev"

REM Wait for backend to start
timeout /t 3 /nobreak

REM Start frontend
echo 📱 Starting Frontend (Expo) on http://localhost:19006
echo Press 'w' for web, 'i' for iOS, 'a' for Android
echo.
cmd /k npm start

echo.
pause
