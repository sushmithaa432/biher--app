# Backend Debugging & Testing Guide

## Issues Fixed

### 1. ✅ Data Persistence (Issue #3)
**Problem:** Data disappearing on server restart
**Root Cause:** Seed script (`scripts/seed.js`) was clearing all data
**Solution:** 
- Seed script is now separate - only run manually with `npm run seed`
- MongoDB connection is persistent - data stays in cloud database
- Never run seed script unless you want to reset to test data

### 2. ✅ Announcement Query Logic (Issue #2)
**Problem:** Announcements not showing for students
**Root Cause:** Query logic didn't handle empty recipients array properly
**Solution:** Updated query to match:
- Students in recipients array
- Empty recipients + matching semester
- Empty recipients + matching department  
- Both semester AND department match

### 3. ✅ Response Format Consistency
**Problem:** Frontend expected `{ data: ... }` wrapper
**Solution:** All endpoints now return consistent format

### 4. ✅ Comprehensive Logging
**Added detailed console logs for:**
- Announcement creation and fetching
- Study material upload and fetching
- Socket.IO events
- Error tracking

## MongoDB Connection

**Connection String:** `mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB`

**Database:** `biherAppDB`

**Collections:**
- `users` - Authentication
- `students` - Student profiles
- `faculty` - Faculty profiles
- `announcements` - All announcements
- `studymaterials` - All study materials
- `marks` - Student marks
- `feedbacks` - Faculty feedback

## Testing Steps

### 1. Start Backend Server
```bash
cd backend
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

### 2. Test Health Check
Open: `http://172.29.95.215:5000/health`

**Expected Response:**
```json
{
  "status": "✅ Server is running",
  "timestamp": "2025-11-03T..."
}
```

### 3. Test Faculty Login
**Endpoint:** `POST http://172.29.95.215:5000/api/auth/login`

**Body:**
```json
{
  "username": "faculty1",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "username": "faculty1",
    "userType": "faculty",
    ...
  }
}
```

### 4. Test Create Announcement (Faculty)
**Endpoint:** `POST http://172.29.95.215:5000/api/announcements`

**Headers:**
```
Authorization: Bearer <faculty_token>
Content-Type: application/json
```

**Body:**
```json
{
  "subject": "Computer Science",
  "title": "Test Announcement",
  "message": "This is a test announcement",
  "recipients": [],
  "semester": 4,
  "department": "Computer Science",
  "isUrgent": false
}
```

**Backend Console Output:**
```
📢 Creating announcement: {
  title: 'Test Announcement',
  subject: 'Computer Science',
  semester: 4,
  department: 'Computer Science',
  recipientsCount: 0,
  facultyName: 'Dr. Ramesh Kumar'
}
✅ Announcement saved to DB with ID: 673f...
📡 Socket event 'announcementCreated' emitted
```

**Expected Response:**
```json
{
  "message": "Announcement created successfully",
  "data": {
    "_id": "673f...",
    "title": "Test Announcement",
    ...
  }
}
```

### 5. Test Student Login
**Endpoint:** `POST http://172.29.95.215:5000/api/auth/login`

**Body:**
```json
{
  "username": "student1",
  "password": "password123"
}
```

### 6. Test Get Announcements (Student)
**Endpoint:** `GET http://172.29.95.215:5000/api/announcements/student`

**Headers:**
```
Authorization: Bearer <student_token>
```

**Backend Console Output:**
```
📢 Fetching announcements for student: Student 1 Semester: 4 Dept: Computer Science
📢 Found 5 announcements for student Student 1
```

**Expected Response:**
```json
{
  "data": [
    {
      "_id": "...",
      "title": "Test Announcement",
      "message": "...",
      "facultyId": {
        "name": "Dr. Ramesh Kumar",
        ...
      },
      ...
    }
  ]
}
```

### 7. Test Upload Study Material (Faculty)
**Endpoint:** `POST http://172.29.95.215:5000/api/study-materials/upload`

**Headers:**
```
Authorization: Bearer <faculty_token>
Content-Type: application/json
```

**Body:**
```json
{
  "subject": "Data Structures",
  "folder": "CSE",
  "title": "Test Material",
  "description": "Test description",
  "category": "Notes",
  "link": "https://example.com/test.pdf",
  "fileName": "test.pdf",
  "fileUrl": "https://example.com/test.pdf"
}
```

**Backend Console Output:**
```
📚 Uploading study material: {
  title: 'Test Material',
  subject: 'Data Structures',
  folder: 'CSE',
  category: 'Notes',
  facultyName: 'Dr. Ramesh Kumar'
}
✅ Study material saved to DB with ID: 673f...
📡 Socket event 'studyMaterialUploaded' emitted
```

### 8. Test Get Study Materials (Student)
**Endpoint:** `GET http://172.29.95.215:5000/api/study-materials/student`

**Headers:**
```
Authorization: Bearer <student_token>
```

**Backend Console Output:**
```
📚 Fetching study materials with query: {}
📚 Found 8 study materials
```

## Socket.IO Testing

### Check Socket Connection
**Frontend Console (Browser):**
```javascript
// Should see in console:
🔌 User connected: <socket_id>
```

### Test Real-Time Updates
1. Open Student Dashboard in one browser
2. Open Faculty Dashboard in another
3. Faculty creates announcement
4. Student should see it immediately without refresh

**Frontend Console (Student):**
```
📢 New announcement received: { announcement: {...}, facultyName: '...' }
```

## Common Issues & Solutions

### Issue: "Student not found" or "Faculty not found"
**Check:**
1. Is user logged in? Check AsyncStorage for token
2. Does user profile exist in database?
3. Does userId in JWT match userId in Student/Faculty collection?

**Solution:**
```bash
# Run seed script to create test users
cd backend
npm run seed
```

### Issue: Announcements not showing
**Check Backend Console:**
- Look for: `📢 Fetching announcements for student: ...`
- Check: `📢 Found X announcements`

**If Found 0 announcements:**
1. Check student semester/department in database
2. Check announcement semester/department
3. Verify query logic matches

**Debug Query:**
```javascript
// In MongoDB Compass or shell
db.students.findOne({ rollNo: "U22IT001" })
// Check semester and department

db.announcements.find({
  $or: [
    { semester: 4 },
    { department: "Computer Science" }
  ]
})
```

### Issue: Study materials not showing
**Check Backend Console:**
- Look for: `📚 Fetching study materials with query: ...`
- Check: `📚 Found X study materials`

**If Found 0 materials:**
1. Check if materials exist: `db.studymaterials.find()`
2. Verify API endpoint is correct
3. Check authentication token

### Issue: Socket not connecting
**Check:**
1. Backend server is running
2. IP address matches: `172.29.95.215:5000`
3. CORS is enabled
4. No firewall blocking

**Test Socket:**
```bash
# In browser console
const socket = io("http://172.29.95.215:5000");
socket.on('connect', () => console.log('Connected:', socket.id));
```

### Issue: Data disappears on restart
**DO NOT run:** `npm run seed` (unless you want to reset)

**Verify MongoDB Connection:**
1. Check `.env` file has correct MONGODB_URI
2. Check `server.js` uses correct connection string
3. Verify MongoDB Atlas cluster is running

## API Endpoints Summary

### Authentication
- `POST /api/auth/login` - Login (no auth required)

### Announcements
- `GET /api/announcements/student` - Get student announcements (student auth)
- `GET /api/announcements/faculty` - Get faculty announcements (faculty auth)
- `POST /api/announcements` - Create announcement (faculty auth)
- `PUT /api/announcements/:id` - Update announcement (faculty auth)
- `DELETE /api/announcements/:id` - Delete announcement (faculty auth)

### Study Materials
- `GET /api/study-materials/student` - Get all materials (student auth)
- `GET /api/study-materials/subject/:subject` - Get by subject (student auth)
- `POST /api/study-materials/upload` - Upload material (faculty auth)
- `PUT /api/study-materials/:id` - Update material (faculty auth)
- `DELETE /api/study-materials/:id` - Delete material (faculty auth)

## Test Credentials

**Faculty:**
- Username: `faculty1` / Password: `password123`
- Username: `faculty2` / Password: `password123`
- Username: `faculty3` / Password: `password123`

**Students:**
- Username: `student1` / Password: `password123`
- Username: `student2` / Password: `password123`
- ... (student1 to student50)

## Monitoring

### Watch Backend Logs
All operations now have emoji-prefixed logs:
- 📢 Announcements
- 📚 Study Materials
- 🔌 Socket connections
- ✅ Success operations
- ❌ Errors
- ⚠️ Warnings
- 📡 Socket events

### Check Database
Use MongoDB Compass or Atlas UI:
```
Connection: mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB
```

View collections to verify data is persisting.
