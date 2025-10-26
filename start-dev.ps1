# BIHER App Development Start Script (PowerShell)
# This script starts both the backend API and frontend UI

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "🚀 BIHER College Management System" -ForegroundColor Green
Write-Host "Starting Backend API & Frontend UI..." -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Check if backend directory exists
if (-not (Test-Path "backend")) {
    Write-Host "❌ Backend folder not found!" -ForegroundColor Red
    exit 1
}

# Function to start backend
function Start-Backend {
    Write-Host "📦 Starting Backend API Server..." -ForegroundColor Yellow
    Push-Location backend
    
    # Check if node_modules exists
    if (-not (Test-Path "node_modules")) {
        Write-Host "📥 Installing backend dependencies..." -ForegroundColor Yellow
        npm install
    }
    
    # Start the backend server
    Write-Host "✅ Backend starting on http://localhost:3000" -ForegroundColor Green
    npm run dev
    
    Pop-Location
}

# Function to start frontend
function Start-Frontend {
    Write-Host "📱 Starting Frontend (Expo)..." -ForegroundColor Yellow
    
    # Check if node_modules exists
    if (-not (Test-Path "node_modules")) {
        Write-Host "📥 Installing frontend dependencies..." -ForegroundColor Yellow
        npm install
    }
    
    Write-Host "✅ Frontend starting on http://localhost:19006" -ForegroundColor Green
    Write-Host "Press 'w' for web, 'i' for iOS, 'a' for Android" -ForegroundColor Cyan
    npm start
}

# Start both servers in separate processes
Write-Host "🔧 Opening terminals for both servers..." -ForegroundColor Yellow
Write-Host ""

# Start backend in a new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot'; npm --prefix backend run dev" -WindowStyle Normal

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend in current terminal
Start-Frontend
