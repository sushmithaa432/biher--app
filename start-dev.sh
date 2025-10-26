#!/bin/bash

# BIHER App Development Start Script (Bash)
# This script starts both the backend API and frontend UI
# Usage: chmod +x start-dev.sh && ./start-dev.sh

clear

echo "================================================"
echo "🚀 BIHER College Management System"
echo "Starting Backend API & Frontend UI..."
echo "================================================"
echo ""

# Check if backend directory exists
if [ ! -d "backend" ]; then
    echo "❌ Backend folder not found!"
    exit 1
fi

# Function to start backend
start_backend() {
    echo "📦 Starting Backend API Server..."
    
    # Check if node_modules exists
    if [ ! -d "backend/node_modules" ]; then
        echo "📥 Installing backend dependencies..."
        cd backend
        npm install
        cd ..
    fi
    
    echo "✅ Backend starting on http://localhost:3000"
    cd backend
    npm run dev
}

# Function to start frontend
start_frontend() {
    echo "📱 Starting Frontend (Expo)..."
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        echo "📥 Installing frontend dependencies..."
        npm install
    fi
    
    echo "✅ Frontend starting on http://localhost:19006"
    echo "Press 'w' for web, 'i' for iOS, 'a' for Android"
    npm start
}

# Start both servers
echo "🔧 Opening terminals for both servers..."
echo ""

# Start backend in a new process
start_backend &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend in current terminal
start_frontend

# Wait for frontend to complete, then kill backend
wait
kill $BACKEND_PID 2>/dev/null

echo "✅ All servers stopped"
