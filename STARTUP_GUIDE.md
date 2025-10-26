# 🚀 BIHER App - Startup Guide

Complete guide to start the backend API and frontend UI with a single command.

---

## ⚡ Quick Start (All Platforms)

### Option 1: Using npm script (Recommended)

```bash
npm run dev:all
```

### Option 2: Platform-specific scripts

#### Windows (.bat file)
```bash
start-dev.bat
```

Or right-click `start-dev.bat` and select "Run as Administrator"

#### Windows (PowerShell)
```powershell
.\start-dev.ps1
```

If you get an error about execution policy:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\start-dev.ps1
```

#### Mac/Linux (.sh file)
```bash
chmod +x start-dev.sh
./start-dev.sh
```

---

## 📋 What Each Script Does

### start-dev.bat (Windows Batch)
✅ Checks if backend folder exists
✅ Installs dependencies if needed
✅ Opens backend in a new window
✅ Opens frontend in current window
✅ Auto-detects if node_modules are missing

### start-dev.ps1 (PowerShell)
✅ Same as batch but with PowerShell
✅ Better error handling
✅ Colored output for better readability
✅ Environment validation

### start-dev.sh (Bash/Mac/Linux)
✅ Unix/Linux equivalent
✅ Runs backend and frontend in background
✅ Auto-cleanup on exit
✅ Proper process management

---

## 📂 Expected Output

When you run the startup script, you should see:

```
================================================
🚀 BIHER College Management System
Starting Backend API & Frontend UI...
================================================

🔧 Opening terminals for both servers...

📦 Starting Backend API Server on http://localhost:3000
✅ MongoDB connected successfully
🚀 Server running on port 3000

📱 Starting Frontend (Expo) on http://localhost:19006
Press 'w' for web, 'i' for iOS, 'a' for Android
```

---

## ✅ Verification Steps

### 1. Backend API
Open your browser and go to:
```
http://localhost:3000/health
```

You should see:
```json
{
  "status": "✅ Server is running",
  "timestamp": "2024-10-26T..."
}
```

### 2. Frontend UI
Open your browser and go to:
```
http://localhost:19006
```

Or press `w` in the Expo terminal to open web version

### 3. Test Login
- Username: `student` | Password: `4321`
- Username: `faculty` | Password: `1234`

---

## 🆘 Troubleshooting

### Issue: "Port 3000 already in use"
**Solution:** Kill the existing process on port 3000
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: "npm command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "Backend folder not found"
**Solution:** Make sure you're running the script from the project root directory

### Issue: MongoDB connection error
**Solution:** Make sure MongoDB is running
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Docker
docker run -d -p 27017:27017 mongo
```

### Issue: PowerShell execution policy error
**Solution:** Allow scripts to run
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Issue: Dependencies not installing
**Solution:** Manually install
```bash
cd backend
npm install
cd ..
npm install
```

---

## 🔧 Manual Startup (If Scripts Don't Work)

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on port 3000
```

### Terminal 2 - Frontend
```bash
npm start
```

Expected output:
```
> expo start
expo: starting metro bundler
...
Press 'w' to open web
```

---

## 📊 Ports Used

| Service | Port | URL |
|---------|------|-----|
| Backend API | 3000 | http://localhost:3000 |
| Frontend (Expo) | 19006 | http://localhost:19006 |
| Expo Metro | 19000 | http://localhost:19000 |

---

## 🚫 How to Stop Servers

### Windows
- Close the terminal windows or press `Ctrl+C` in each

### Mac/Linux
- Press `Ctrl+C` in the terminal

---

## 📝 Environment Setup

### MongoDB Connection
The backend uses:
```
mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB
```

This is configured in `backend/server.js`

### API Base URL
Frontend uses:
```
http://localhost:3000/api
```

Configured in `constants/Api.tsx`

---

## 🎓 First Time Setup

If this is your first time running the app:

1. **Install Node.js**
   ```bash
   https://nodejs.org/
   ```

2. **Install MongoDB** (Optional - using MongoDB Atlas cloud)
   ```bash
   brew install mongodb-community  # Mac
   # or use Docker
   docker run -d -p 27017:27017 mongo
   ```

3. **Navigate to project**
   ```bash
   cd D:\projects\biher--app
   ```

4. **Run startup script**
   ```bash
   start-dev.bat  # or .\start-dev.ps1 or ./start-dev.sh
   ```

5. **Wait for initialization**
   - Backend takes ~5 seconds to connect to MongoDB
   - Frontend takes ~30 seconds to initialize

6. **Test in browser**
   - Backend: http://localhost:3000/health
   - Frontend: http://localhost:19006

---

## ✨ What's Running

### Backend Services
- ✅ Express.js API Server
- ✅ MongoDB Connection
- ✅ JWT Authentication
- ✅ 40+ REST Endpoints
- ✅ CORS Enabled

### Frontend Services
- ✅ React Native (Expo)
- ✅ Hot Module Reloading
- ✅ API Integration
- ✅ Student & Faculty Dashboards

---

## 🔐 Default Test Credentials

### Student
- **Username:** `student`
- **Password:** `4321`

### Faculty
- **Username:** `faculty`
- **Password:** `1234`

---

## 📚 API Documentation

After starting the servers, access:

- **API Docs:** Check `backend/README.md`
- **Integration Guide:** Check `CLONED_UI_SETUP.md`
- **API Endpoints:** Check `constants/Api.tsx`

---

## 🚀 Next Steps

1. ✅ Start both servers using the startup script
2. ✅ Open http://localhost:19006 in browser
3. ✅ Login with test credentials
4. ✅ Verify data loads from backend
5. ✅ Check student dashboard shows real data

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify MongoDB is running
3. Verify ports 3000 and 19006 are available
4. Check console logs for specific errors
5. Review `backend/README.md` for API details

---

## ✅ Success Checklist

After startup, you should have:
- ✅ Backend running on http://localhost:3000
- ✅ Frontend running on http://localhost:19006
- ✅ MongoDB connected to backend
- ✅ Both terminals showing "running" status
- ✅ Can login with test credentials
- ✅ Student dashboard shows real data from API

---

**You're all set! Happy coding! 🎉**
