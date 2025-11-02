# Server Management Guide

## Common Issues & Solutions

### ❌ Error: Port 5000 Already in Use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause:** Another instance of the server is already running on port 5000

**Solution 1: Find and Kill the Process**

```bash
# Step 1: Find the process using port 5000
netstat -ano | findstr :5000

# Output will show something like:
# TCP    0.0.0.0:5000    0.0.0.0:0    LISTENING    24548
#                                                   ^^^^^ This is the PID

# Step 2: Kill the process (replace 24548 with your PID)
taskkill /F /PID 24548

# Step 3: Start server again
npm start
```

**Solution 2: Use a Different Port**

Edit `backend/server.js` line 79:
```javascript
const PORT = process.env.PORT || 5001; // Change to 5001
```

Then update frontend IP addresses to use port 5001.

---

## Server Commands

### Start Server
```bash
cd backend
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready
```

### Stop Server
- Press `Ctrl + C` in the terminal
- Or close the terminal window
- Or use `taskkill` command

### Restart Server
```bash
# Method 1: Stop and start
Ctrl + C
npm start

# Method 2: Kill process and start
taskkill /F /PID <process_id>
npm start
```

### Check if Server is Running
```bash
netstat -ano | findstr :5000
```

**If running, you'll see:**
```
TCP    0.0.0.0:5000    0.0.0.0:0    LISTENING    <PID>
```

**If not running:**
No output

---

## MongoDB Warnings (Fixed)

### ❌ Old Warning (Deprecated)
```
Warning: useNewUrlParser is a deprecated option
Warning: useUnifiedTopology is a deprecated option
```

### ✅ Fixed
Removed deprecated options from `server.js`:
```javascript
// OLD (with warnings)
await mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// NEW (no warnings)
await mongoose.connect(mongoUri);
```

These options are no longer needed in MongoDB driver v4+.

---

## Socket.IO Connections

### Check Active Connections
Look for this in server console:
```
🔌 User connected: <socket_id>
```

### Disconnect Events
```
🔌 User disconnected: <socket_id>
```

### No Connections?
**Possible causes:**
1. Frontend not running
2. IP address mismatch
3. CORS issues
4. Firewall blocking

**Solution:**
- Check frontend is running
- Verify IP: `172.29.95.215:5000`
- Check CORS settings in `server.js`

---

## Process Management

### Find All Node Processes
```bash
tasklist | findstr node
```

### Kill All Node Processes (Use with caution!)
```bash
taskkill /F /IM node.exe
```

### Kill Specific Process by PID
```bash
taskkill /F /PID <process_id>
```

### Kill Process by Port
```bash
# Find PID
netstat -ano | findstr :5000

# Kill it
taskkill /F /PID <pid_from_above>
```

---

## Logs & Debugging

### Enable Detailed Logs
The server already has comprehensive logging with emojis:
- ✅ Success operations
- ❌ Errors
- 📢 Announcements
- 📚 Study Materials
- 📝 Feedback
- 🔌 Socket connections
- 📡 Socket events

### Check Specific Logs

**MongoDB Connection:**
```
✅ MongoDB connected successfully
```

**Server Start:**
```
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready
```

**API Requests:**
```
📢 Fetching announcements for student: Student 1
📚 Uploading study material: {...}
📝 Submitting feedback: {...}
```

**Socket Events:**
```
🔌 User connected: abc123
📡 Socket event 'announcementCreated' emitted
```

---

## Environment Variables

### Current Setup
File: `backend/.env`
```
MONGODB_URI=mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB
PORT=5000
JWT_SECRET=your-secret-key-here
```

### Change Port
Edit `.env`:
```
PORT=5001
```

Or edit `server.js` directly:
```javascript
const PORT = process.env.PORT || 5001;
```

---

## Quick Troubleshooting

### Server won't start
1. Check if port is in use: `netstat -ano | findstr :5000`
2. Kill existing process: `taskkill /F /PID <pid>`
3. Check MongoDB connection string
4. Verify all dependencies installed: `npm install`

### MongoDB connection failed
1. Check internet connection
2. Verify connection string in `server.js`
3. Check MongoDB Atlas cluster is running
4. Verify credentials are correct

### Socket.IO not working
1. Check server console for `🔌 User connected`
2. Verify IP address: `172.29.95.215:5000`
3. Check CORS settings
4. Restart server

### API requests failing
1. Check server is running
2. Verify authentication token
3. Check request URL and method
4. Look for error logs in console

---

## Development Workflow

### Daily Startup
```bash
# 1. Navigate to backend
cd backend

# 2. Check if server is running
netstat -ano | findstr :5000

# 3. If running, kill it
taskkill /F /PID <pid>

# 4. Start fresh
npm start

# 5. Verify output
# Should see: ✅ MongoDB connected successfully
#             🚀 Server running on port 5000
```

### Making Changes
```bash
# 1. Stop server
Ctrl + C

# 2. Make code changes

# 3. Restart server
npm start
```

### Testing
```bash
# 1. Server running in one terminal
npm start

# 2. Watch logs for:
# - API requests
# - Socket connections
# - Database operations
# - Errors

# 3. Test features:
# - Create announcement
# - Upload study material
# - Submit feedback
```

---

## Server Status Checklist

### ✅ Server is Healthy When:
- [ ] MongoDB connected successfully
- [ ] Server running on port 5000
- [ ] Socket.IO enabled
- [ ] No error messages
- [ ] Socket connections showing
- [ ] API requests logging correctly

### ❌ Server Has Issues When:
- [ ] Port already in use error
- [ ] MongoDB connection failed
- [ ] Socket.IO not connecting
- [ ] API requests timing out
- [ ] Error messages in console

---

## Port Reference

### Backend Ports
- **5000** - Main API server
- **5001** - Alternative port (if 5000 in use)

### Frontend Ports
- **8081** - Expo Metro bundler
- **19000** - Expo DevTools
- **19001** - Expo tunnel

### MongoDB
- **27017** - Default MongoDB port (not used with Atlas)
- **Atlas** - Cloud connection (no local port)

---

## Useful Commands

### Check Node Version
```bash
node --version
```

### Check npm Version
```bash
npm --version
```

### Install Dependencies
```bash
npm install
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Emergency Recovery

### Server Completely Broken?

**Step 1: Kill all Node processes**
```bash
taskkill /F /IM node.exe
```

**Step 2: Reinstall dependencies**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

**Step 3: Verify MongoDB connection**
- Check connection string
- Test in MongoDB Compass

**Step 4: Start fresh**
```bash
npm start
```

### Database Issues?

**Reset to test data:**
```bash
npm run seed
```
⚠️ **Warning:** This deletes all data!

**Update subjects:**
```bash
npm run update-subjects
```

---

## Summary

**Most Common Issue:** Port 5000 already in use
**Quick Fix:** `taskkill /F /PID <pid>` then `npm start`

**Server Running Successfully:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready
```

**Keep terminal open** to see real-time logs and debug issues!
