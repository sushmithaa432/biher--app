# 🎯 RUN ME FIRST - Startup Instructions

## 🚀 Quick Start (Choose One Method)

### Method 1: Simplest Way (Windows)
Double-click this file:
```
start-dev.bat
```

### Method 2: With npm (All Platforms)
Open terminal in project folder and run:
```bash
npm run dev:all
```

### Method 3: PowerShell (Windows)
```powershell
.\start-dev.ps1
```

### Method 4: Bash (Mac/Linux)
```bash
chmod +x start-dev.sh
./start-dev.sh
```

### Method 5: Manual (All Platforms)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

---

## ✅ What To Expect

1. **Backend starts** on `http://localhost:3000`
2. **Frontend starts** on `http://localhost:19006`
3. **Two terminal windows** open automatically (Methods 1-3)
4. **Wait 30 seconds** for full initialization

---

## 🔐 Login Credentials

```
Student:
  Username: student
  Password: 4321

Faculty:
  Username: faculty
  Password: 1234
```

---

## 🌐 URLs to Check

| Service | URL |
|---------|-----|
| Frontend | http://localhost:19006 |
| Backend Health | http://localhost:3000/health |
| API Docs | Check `backend/README.md` |

---

## 📚 Documentation Files

After startup, read these in order:

1. **`STARTUP_GUIDE.md`** - Detailed startup guide
2. **`UI_INTEGRATION_COMPLETE.md`** - How integration works
3. **`CLONED_UI_SETUP.md`** - API usage examples
4. **`backend/README.md`** - API reference

---

## 🆘 Common Issues

### "Port 3000 already in use"
Kill existing process:
```bash
# Windows
taskkill /F /IM node.exe

# Mac/Linux
pkill -f "node.*3000"
```

### "npm not found"
Install Node.js: https://nodejs.org/

### "No such file or directory"
Make sure you're in the project root folder

### "MongoDB connection failed"
The app uses MongoDB Atlas cloud (no local setup needed)

---

## ✨ Success Indicators

You'll know it's working when you see:

✅ Backend terminal: `✅ MongoDB connected successfully`
✅ Backend terminal: `🚀 Server running on port 3000`
✅ Frontend terminal: `Press 'w' for web`
✅ Can login with test credentials
✅ Dashboard shows real data

---

## 🎓 Next Steps

1. Run startup script
2. Login with credentials above
3. Check student dashboard loads data
4. Test marking announcements as read
5. Explore API responses
6. Integrate more screens
7. Deploy to production

---

## 📞 Need Help?

1. Check **`STARTUP_GUIDE.md`** troubleshooting section
2. Verify ports 3000 and 19006 are free
3. Ensure Node.js is installed
4. Check internet connection
5. Review error messages in terminal

---

**Ready? Pick a startup method above and let's go! 🚀**
