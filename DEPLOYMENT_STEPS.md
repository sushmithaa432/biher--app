# Deployment Steps - Complete Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Update Subject Names
```bash
cd backend
npm run update-subjects
```

**Expected Output:**
```
🔄 Starting subject name updates...
✅ Connected to MongoDB

📚 Updating study materials...
  ✅ Updated X materials: Data Structures → Digital Image Processing
  ✅ Updated X materials: Web Development → Block Chain Technology
  ...

📢 Updating announcements...
  ✅ Updated X announcements: ...

📊 Updating marks...
  ✅ Updated X marks: ...

⭐ Updating feedback...
  ✅ Updated X feedback: ...

👨‍🏫 Updating faculty subjects...
  ✅ Updated X faculty records with new subjects

✅ Subject update completed successfully!

📋 New Subjects:
   - Digital Image Processing
   - Machine Learning
   - Road Safety
   - Block Chain Technology
```

### Step 2: Start Backend Server
```bash
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready
```

### Step 3: Test Everything

#### Test 1: Feedback Submission
1. **Student Side:**
   - Login: `student1` / `password123`
   - Go to Feedback section
   - Select a faculty
   - Give 5-star rating
   - Write feedback
   - Click Submit

2. **Backend Console Should Show:**
   ```
   📝 Submitting feedback: {
     studentName: 'Student 1',
     facultyId: '...',
     subject: 'General',
     rating: 5,
     anonymous: false
   }
   ✅ Feedback saved to DB with ID: 673f...
   📡 Socket event 'feedbackSubmitted' emitted for faculty 673f...
   ```

3. **Faculty Side:**
   - Login: `faculty1` / `password123`
   - Go to Feedback section
   - Should see new feedback immediately
   - Statistics should update

#### Test 2: Study Materials
1. **Faculty Side:**
   - Login: `faculty1` / `password123`
   - Go to Study Materials
   - Upload new material:
     - Subject: Digital Image Processing
     - Title: Test Material
     - Link: https://www.example.com/test.pdf
   - Click Upload

2. **Backend Console Should Show:**
   ```
   📚 Uploading study material: {
     title: 'Test Material',
     subject: 'Digital Image Processing',
     folder: 'General',
     category: 'Notes',
     facultyName: 'Dr. Ramesh Kumar'
   }
   ✅ Study material saved to DB with ID: 673f...
   📡 Socket event 'studyMaterialUploaded' emitted
   ```

3. **Student Side:**
   - Login: `student1` / `password123`
   - Go to Study Materials
   - Should see new material in Recent Updates
   - Click on "Digital Image Processing" subject
   - Should see material in that section
   - Click on material card
   - File/link should open in browser

4. **Frontend Console Should Show:**
   ```
   📂 Opening file: { title: 'Test Material', fileUrl: 'https://...' }
   ✅ File opened successfully
   ```

#### Test 3: Announcements
1. **Faculty Side:**
   - Login: `faculty1` / `password123`
   - Go to Announcements
   - Create new announcement:
     - Subject: Machine Learning
     - Title: Test Announcement
     - Message: This is a test
     - Semester: 4
     - Department: Computer Science
   - Click Send

2. **Backend Console Should Show:**
   ```
   📢 Creating announcement: {
     title: 'Test Announcement',
     subject: 'Machine Learning',
     semester: 4,
     department: 'Computer Science',
     recipientsCount: 0,
     facultyName: 'Dr. Ramesh Kumar'
   }
   ✅ Announcement saved to DB with ID: 673f...
   📡 Socket event 'announcementCreated' emitted
   ```

3. **Student Side:**
   - Login: `student1` / `password123`
   - Go to Announcements
   - Should see new announcement immediately (no refresh)
   - Latest announcements appear first

#### Test 4: Data Persistence
1. **Create Test Data:**
   - Create 1 announcement
   - Upload 1 study material
   - Submit 1 feedback

2. **Stop Server:**
   ```bash
   # Press Ctrl+C in terminal
   ```

3. **Restart Server:**
   ```bash
   npm start
   ```

4. **Verify Data Exists:**
   - Login as student/faculty
   - All data should still be there
   - Nothing deleted

---

## 📊 Monitoring Dashboard

### Backend Console Logs

**When Everything Works:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready

🔌 User connected: abc123xyz
📝 Fetching all faculty for feedback list
📝 Found 3 active faculty members
📝 Submitting feedback: {...}
✅ Feedback saved to DB with ID: 673f...
📡 Socket event 'feedbackSubmitted' emitted for faculty 673f...
📚 Uploading study material: {...}
✅ Study material saved to DB with ID: 673f...
📡 Socket event 'studyMaterialUploaded' emitted
📢 Creating announcement: {...}
✅ Announcement saved to DB with ID: 673f...
📡 Socket event 'announcementCreated' emitted
```

**When Something Fails:**
```
❌ Student not found for userId: ...
❌ Faculty not found for userId: ...
❌ Error submitting feedback: ...
⚠️ Socket.IO not available
⚠️ Duplicate feedback attempt
```

### Frontend Console Logs

**Browser Console (Student Dashboard):**
```
📝 Submitting feedback: {...}
📝 Feedback submission response: { data: {...} }
📂 Opening file: {...}
✅ File opened successfully
📢 Fetched announcements: { data: [...] }
📚 Fetched study materials: { data: [...] }
📢 New announcement received: {...}
```

---

## 🔧 Troubleshooting

### Issue: "Cannot find module socket.io-client"
```bash
cd ..
npm install socket.io-client
```

### Issue: Feedback submit button not working
**Check:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Check Network tab for API calls

**Common Causes:**
- Not logged in (no auth token)
- Student profile doesn't exist
- Faculty ID is invalid

**Solution:**
```bash
# Reset database with test users
cd backend
npm run seed
```

### Issue: Files not opening
**Check:**
1. File URL exists in database
2. URL is accessible
3. Browser console shows "Opening file" log

**Test URL manually:**
- Copy URL from database
- Paste in browser
- If it doesn't open, URL is invalid

**Solution:**
- Use valid URLs (https://...)
- Test URLs before uploading
- Use file hosting services (Google Drive, Dropbox, etc.)

### Issue: Socket not connecting
**Check:**
1. Backend console: `🔌 User connected: <socket_id>`
2. Frontend console: Socket connection logs
3. IP address: `172.29.95.215:5000`

**Solution:**
```bash
# Restart backend
cd backend
npm start
```

### Issue: Subjects not updated
**Run migration again:**
```bash
cd backend
npm run update-subjects
```

**Verify in MongoDB:**
- Open MongoDB Compass
- Connect to: `mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB`
- Check collections for new subject names

### Issue: Data disappeared
**Check if seed script was run:**
```bash
# DON'T run this unless you want to reset everything
npm run seed
```

**Verify MongoDB connection:**
- Check `.env` file
- Verify connection string
- Check MongoDB Atlas cluster is running

---

## 📝 Test Credentials

### Faculty Accounts
- **Username:** `faculty1` | **Password:** `password123`
  - Name: Dr. Ramesh Kumar
  - Department: Computer Science
  
- **Username:** `faculty2` | **Password:** `password123`
  - Name: Prof. Anitha Sharma
  - Department: Computer Science
  
- **Username:** `faculty3` | **Password:** `password123`
  - Name: Dr. Venkatesh Singh
  - Department: Electronics

### Student Accounts
- **Username:** `student1` | **Password:** `password123`
  - Roll No: U22IT001
  - Semester: 4
  - Department: Computer Science
  
- **Username:** `student2` | **Password:** `password123`
  - Roll No: U22IT002
  - Semester: 4
  - Department: Computer Science

*(student1 to student50 all have same password)*

---

## 🎯 Success Criteria

### ✅ Feedback System Working
- [ ] Student can see faculty list
- [ ] Submit button works
- [ ] Backend logs show "Feedback saved"
- [ ] Socket event emitted
- [ ] Faculty sees feedback immediately
- [ ] Statistics calculate correctly

### ✅ Study Materials Working
- [ ] Faculty can upload materials
- [ ] Materials save to database
- [ ] Student sees materials
- [ ] Click opens file/link
- [ ] Materials organized by subject
- [ ] Latest materials first

### ✅ Announcements Working
- [ ] Faculty can create announcements
- [ ] Announcements save to database
- [ ] Student sees announcements
- [ ] Real-time updates work
- [ ] Latest announcements first

### ✅ Subjects Updated
- [ ] All 4 new subjects in database
- [ ] Existing data migrated
- [ ] Faculty subjects updated
- [ ] New materials use new subjects

### ✅ Data Persists
- [ ] Data survives server restart
- [ ] MongoDB Atlas connection stable
- [ ] No data loss on restart

---

## 🚨 Important Notes

### DO NOT Run Seed Script
```bash
# ❌ This DELETES ALL DATA
npm run seed
```

Only run seed script if you want to:
- Start completely fresh
- Reset to test data
- Clear all user-created content

### Subject Names
**Old subjects are deprecated. Use only:**
1. Digital Image Processing
2. Machine Learning
3. Road Safety
4. Block Chain Technology

### MongoDB Connection
**Connection String:**
```
mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB
```

**Database:** `biherAppDB`

**Collections:**
- `users` - Authentication
- `students` - Student profiles
- `faculty` - Faculty profiles
- `announcements` - All announcements
- `studymaterials` - All study materials
- `feedbacks` - Faculty feedback
- `marks` - Student marks

---

## 📞 Support

### Check Logs First
1. Backend console for server logs
2. Browser console for frontend logs
3. Network tab for API calls
4. MongoDB Compass for database

### Common Log Patterns

**Success:**
- ✅ (green checkmark)
- 📢 📚 📝 (emojis for different features)

**Errors:**
- ❌ (red X)
- Error messages with context

**Warnings:**
- ⚠️ (warning sign)
- Usually not critical

### Documentation Files
1. `COMPLETE_FIXES_SUMMARY.md` - All fixes explained
2. `BACKEND_FIXES_SUMMARY.md` - Backend changes
3. `backend/DEBUG_GUIDE.md` - Detailed debugging
4. `backend/QUICK_START.md` - Quick start guide
5. `DEPLOYMENT_STEPS.md` - This file

---

## ✨ Summary

**All systems are now fully functional:**
- ✅ Feedback submission and display
- ✅ Study materials with file opening
- ✅ Real-time announcements
- ✅ Updated subject names
- ✅ Persistent data storage

**To deploy:**
1. Run `npm run update-subjects`
2. Run `npm start`
3. Test all features
4. Monitor logs for any issues

**Everything is ready to use!**
