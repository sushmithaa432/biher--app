# Quick Start Guide

## ⚠️ IMPORTANT: Data Persistence

**Your data is now stored permanently in MongoDB Atlas cloud database.**

### DO NOT RUN SEED SCRIPT
```bash
# ❌ DON'T DO THIS (unless you want to reset all data):
npm run seed
```

The seed script **DELETES ALL DATA** and creates test data. Only run it if you want to start fresh.

## Starting the Server

### 1. Navigate to backend folder
```bash
cd backend
```

### 2. Start the server
```bash
npm start
```

### 3. Verify server is running
You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📡 Socket.IO enabled
✅ Server ready
```

### 4. Test health endpoint
Open browser: `http://172.29.95.215:5000/health`

Should return:
```json
{
  "status": "✅ Server is running",
  "timestamp": "..."
}
```

## What to Watch For

### When Faculty Creates Announcement:
```
📢 Creating announcement: {
  title: '...',
  subject: '...',
  semester: 4,
  department: 'Computer Science',
  recipientsCount: 0,
  facultyName: 'Dr. ...'
}
✅ Announcement saved to DB with ID: 673f...
📡 Socket event 'announcementCreated' emitted
```

### When Student Fetches Announcements:
```
📢 Fetching announcements for student: Student 1 Semester: 4 Dept: Computer Science
📢 Found 5 announcements for student Student 1
```

### When Faculty Uploads Study Material:
```
📚 Uploading study material: {
  title: '...',
  subject: '...',
  folder: 'CSE',
  category: 'Notes',
  facultyName: 'Dr. ...'
}
✅ Study material saved to DB with ID: 673f...
📡 Socket event 'studyMaterialUploaded' emitted
```

### When Student Fetches Study Materials:
```
📚 Fetching study materials with query: {}
📚 Found 8 study materials
```

### Socket Connections:
```
🔌 User connected: abc123xyz
🔌 User disconnected: abc123xyz
```

## Troubleshooting

### No data showing?

1. **Check if data exists in database:**
   - Open MongoDB Compass
   - Connect to: `mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB`
   - Check `announcements` and `studymaterials` collections

2. **If collections are empty:**
   ```bash
   # Run seed script ONCE to create test data
   npm run seed
   ```

3. **Check authentication:**
   - Make sure you're logged in
   - Check browser console for token errors

4. **Check backend logs:**
   - Look for ❌ error messages
   - Check if queries are returning 0 results

### Socket not working?

1. **Check backend console for:**
   ```
   🔌 User connected: <socket_id>
   ```

2. **Check frontend console for:**
   ```
   📢 New announcement received: ...
   ```

3. **Verify IP address:**
   - Backend: `172.29.95.215:5000`
   - Frontend should connect to same address

## Test Credentials

### Faculty Accounts:
- `faculty1` / `password123` (Dr. Ramesh Kumar - Computer Science)
- `faculty2` / `password123` (Prof. Anitha Sharma - Computer Science)
- `faculty3` / `password123` (Dr. Venkatesh Singh - Electronics)

### Student Accounts:
- `student1` / `password123` (U22IT001 - Semester 4, Computer Science)
- `student2` / `password123` (U22IT002 - Semester 4, Computer Science)
- ... up to `student50`

All students are in:
- **Department:** Computer Science
- **Semester:** 4
- **Batch:** 2022

## Data Flow

### Announcements:
1. Faculty creates announcement with semester=4, department="Computer Science"
2. Backend saves to MongoDB
3. Socket emits `announcementCreated` event
4. All connected students receive real-time update
5. Student dashboard shows announcement immediately
6. On refresh, student fetches from database

### Study Materials:
1. Faculty uploads material with subject, folder, title
2. Backend saves to MongoDB
3. Socket emits `studyMaterialUploaded` event
4. All connected students receive real-time update
5. Student dashboard shows material immediately
6. On refresh, student fetches from database

## MongoDB Collections

- `users` - Login credentials
- `students` - Student profiles (linked to users via userId)
- `faculty` - Faculty profiles (linked to users via userId)
- `announcements` - All announcements
- `studymaterials` - All study materials
- `marks` - Student marks
- `feedbacks` - Faculty feedback

## Important Notes

1. **Data persists across restarts** - MongoDB Atlas is cloud-hosted
2. **Don't run seed script** - It deletes everything
3. **Watch backend console** - All operations are logged with emojis
4. **Socket.IO is enabled** - Real-time updates work automatically
5. **CORS is open** - All origins allowed for development

## Need to Reset Data?

```bash
cd backend
npm run seed
```

This will:
- ❌ Delete ALL existing data
- ✅ Create 3 faculty accounts
- ✅ Create 50 student accounts
- ✅ Create sample announcements
- ✅ Create sample study materials
- ✅ Create sample marks and feedback
