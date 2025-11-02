# 🌱 DATABASE SEEDING & DEPLOYMENT GUIDE

## 📋 Quick Start - Complete Setup

### Step 1: Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../
npm install
```

### Step 2: Setup Environment Variables

Create `.env` file in `/backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/biher
JWT_SECRET=your_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

### Step 3: Start MongoDB
```bash
# On Windows (if MongoDB is installed)
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Step 4: Seed the Database
```bash
cd backend
npm run seed
```

**Output should look like:**
```
🌱 Starting database seeding...

✅ Connected to MongoDB

🗑️  Clearing existing data...
✅ Cleared all collections

👨‍🏫 Creating faculty users and records...
  ✅ Created faculty: Dr. Ramesh Kumar
  ✅ Created faculty: Prof. Anitha Sharma
  ✅ Created faculty: Dr. Venkatesh Singh

👨‍🎓 Creating student users and records...
  ✅ Created student: Arjun Patel (IT21001)
  ✅ Created student: Priya Sharma (IT21002)
  ✅ Created student: Rahul Kumar (IT21003)
  ✅ Created student: Neha Gupta (IT21004)
  ✅ Created student: Vikram Singh (IT21005)

📢 Creating announcements...
  ✅ Created announcement: Semester Exam Schedule Released
  ✅ Created announcement: New Course Material Uploaded
  ✅ Created announcement: Holiday Notification
  ✅ Created announcement: Assignment Submission Deadline Extended
  ✅ Created announcement: Mid-Term Exam Results Published

📊 Creating marks...
  ✅ Created marks for: Arjun Patel
  ✅ Created marks for: Priya Sharma
  ✅ Created marks for: Rahul Kumar
  ✅ Created marks for: Neha Gupta
  ✅ Created marks for: Vikram Singh

⭐ Creating feedback...
  ✅ Created feedback from Student for faculty
  ✅ Created feedback from Student for faculty
  ✅ Created feedback from Anonymous for faculty
  ✅ Created feedback from Student for faculty
  ✅ Created feedback from Anonymous for faculty

📚 Creating study materials...
  ✅ Created material: Data Structures Fundamentals
  ✅ Created material: Tree and Graph Algorithms
  ✅ Created material: Sorting Algorithms Explained
  ✅ Created material: HTML & CSS Basics
  ✅ Created material: JavaScript Advanced Concepts
  ✅ Created material: React Tutorial
  ✅ Created material: Microcontroller Programming
  ✅ Created material: Digital Design Principles

✅ Database seeding completed successfully!

📊 Seeding Summary:
   - Faculty Created: 3
   - Students Created: 5
   - Announcements Created: 5
   - Marks Created: 15
   - Feedback Created: 5
   - Study Materials Created: 8

🔑 Test Credentials:
   Student: student1 / password123
   Faculty: faculty1 / password123
```

### Step 5: Start Backend Server
```bash
# From backend directory
npm start

# Output:
# Server running on port 5000
# ✅ Connected to MongoDB
```

### Step 6: Start Frontend (Expo)
```bash
# From root directory
npx expo start

# Then choose:
# - Press 'w' for web
# - Press 'i' for iOS
# - Press 'a' for Android
```

---

## 🗄️ Database Schema Overview

### Collections Created:

#### 1. **Users** (5 Faculty + 5 Students)
```javascript
{
  username: "student1",
  email: "student1@biher.edu",
  password: "hashed_password",
  userType: "student", // or "faculty"
  rollNo: "IT21001",    // for students
  facultyId: "FAC001",  // for faculty
  isActive: true,
  lastLogin: Date
}
```

#### 2. **Students** (5 records)
```javascript
{
  userId: ObjectId,
  rollNo: "IT21001",
  name: "Arjun Patel",
  email: "student1@biher.edu",
  phone: "9123456789",
  department: "Computer Science",
  semester: 4,
  batch: 2021,
  cgpa: 8.5,
  totalCredits: 120,
  obtainedCredits: 115
}
```

#### 3. **Faculty** (3 records)
```javascript
{
  userId: ObjectId,
  facultyId: "FAC001",
  name: "Dr. Ramesh Kumar",
  email: "faculty1@biher.edu",
  phone: "9876543210",
  department: "Computer Science",
  designation: "Associate Professor",
  specialization: "Data Structures & Algorithms",
  qualifications: ["B.Tech", "M.Tech", "PhD"],
  subjects: ["Data Structures", "Database Systems"],
  rating: 4.5
}
```

#### 4. **Announcements** (5 records)
```javascript
{
  facultyId: ObjectId,
  title: "Semester Exam Schedule Released",
  message: "Full announcement text...",
  semester: 4,
  isUrgent: true,
  readBy: [ObjectId, ObjectId],
  createdAt: Date
}
```

#### 5. **Marks** (15 records - 5 students × 3 subjects)
```javascript
{
  studentId: ObjectId,
  facultyId: ObjectId,
  subject: "Data Structures",
  internal: 35,
  semester: 45,
  grade: "B+",
  createdAt: Date
}
```

#### 6. **Feedback** (5 records)
```javascript
{
  studentId: ObjectId,
  facultyId: ObjectId,
  rating: 5,
  comments: "Great teaching...",
  categories: {
    teachingQuality: 5,
    communicationSkills: 4,
    availability: 5,
    subjectKnowledge: 5
  },
  anonymous: false,
  createdAt: Date
}
```

#### 7. **Study Materials** (8 records)
```javascript
{
  facultyId: ObjectId,
  title: "Data Structures Fundamentals",
  subject: "Data Structures",
  category: "Notes",
  folder: "CSE",
  fileType: "pdf",
  url: "https://example.com/file.pdf",
  views: 45,
  downloads: 23,
  uploadedBy: ObjectId,
  createdAt: Date
}
```

---

## 👤 Test User Accounts

### Student Accounts
```
1. Username: student1
   Password: password123
   Roll No: IT21001
   Name: Arjun Patel
   CGPA: 8.5

2. Username: student2
   Password: password123
   Roll No: IT21002
   Name: Priya Sharma
   CGPA: 8.2

3. Username: student3
   Password: password123
   Roll No: IT21003
   Name: Rahul Kumar
   CGPA: 7.8

4. Username: student4
   Password: password123
   Roll No: IT21004
   Name: Neha Gupta
   CGPA: 8.9

5. Username: student5
   Password: password123
   Roll No: IT21005
   Name: Vikram Singh
   CGPA: 7.5
```

### Faculty Accounts
```
1. Username: faculty1
   Password: password123
   Faculty ID: FAC001
   Name: Dr. Ramesh Kumar
   Subjects: Data Structures, Database Systems, Algorithm Design
   Rating: 4.5

2. Username: faculty2
   Password: password123
   Faculty ID: FAC002
   Name: Prof. Anitha Sharma
   Subjects: Web Development, Frontend Development, UI/UX Design
   Rating: 4.3

3. Username: faculty3
   Password: password123
   Faculty ID: FAC003
   Name: Dr. Venkatesh Singh
   Subjects: Embedded Systems, Microcontrollers, Digital Design
   Rating: 4.7
```

---

## 📊 Data Relationships

### Student Features with Seeded Data

**Student 1 (Arjun Patel - IT21001):**
- ✅ Has 3 marks entries (Data Structures, Web Dev, Embedded Systems)
- ✅ Has 5 announcements (1 marked as read)
- ✅ Has 1 feedback submitted to Dr. Ramesh Kumar
- ✅ Can see 8 study materials

**Example Flow:**
1. Login as student1
2. View dashboard → See CGPA 8.5
3. View announcements → See 5 announcements, 1 marked as read
4. Submit feedback → See Faculty list (Dr. Ramesh Kumar, Prof. Anitha, Dr. Venkatesh)
5. View marks → See 3 subjects with marks
6. View study materials → See 8 materials across 3 subjects

### Faculty Features with Seeded Data

**Faculty 1 (Dr. Ramesh Kumar - FAC001):**
- ✅ Has 15 marks entries (5 students × 3 marks each)
- ✅ Has 5 announcements created
- ✅ Has 2 feedback entries received
- ✅ Has 3 study materials uploaded

**Example Flow:**
1. Login as faculty1
2. View dashboard → See stats (pass %, average marks)
3. View announcements → See 5 announcements (can edit/delete)
4. View feedback → See 2 feedback entries with statistics
5. View marks → See 5 students with marks (can edit)
6. Create new announcement → Form opens

---

## 🔄 Re-seeding the Database

**To reset and reseed:**
```bash
cd backend
npm run seed
```

This will:
1. ✅ Clear all existing data
2. ✅ Create fresh 3 faculty members
3. ✅ Create fresh 5 students
4. ✅ Create all relationships and data

**No manual MongoDB cleanup needed!**

---

## 🚀 Production Deployment

### Before Deployment

1. **Update Environment Variables:**
   ```env
   MONGODB_URI=your_production_mongodb_url
   JWT_SECRET=strong_random_secret_key
   NODE_ENV=production
   PORT=5000
   ```

2. **Update API Endpoint in Frontend:**
   - Change `BASE_URL` in `constants/Api.ts`
   - Update `getAuthToken` behavior if needed

3. **Database Security:**
   - Don't use test credentials
   - Create strong passwords
   - Use production MongoDB connection string

4. **SSL/HTTPS:**
   - Enable HTTPS on backend
   - Update frontend to use secure endpoints

5. **Rate Limiting:**
   - Add rate limiting middleware
   - Implement request throttling

### Deployment Steps

```bash
# 1. Build React Native app for production
npx expo build:android   # For Android
# or
npx expo build:ios       # For iOS

# 2. Deploy backend
# Push to your hosting (Heroku, AWS, DigitalOcean, etc.)

# 3. Seed production database (if needed)
npm run seed
```

---

## 🧪 Verification Checklist

After seeding and running the app:

- [ ] Backend server starts without errors
- [ ] MongoDB connection successful
- [ ] All 3 faculty created successfully
- [ ] All 5 students created successfully
- [ ] Can login as student1
- [ ] Can login as faculty1
- [ ] Student dashboard shows correct CGPA
- [ ] Announcements display correctly
- [ ] Feedback can be submitted
- [ ] Study materials are visible
- [ ] Marks are displayed
- [ ] Faculty can edit marks
- [ ] Faculty can create announcements
- [ ] All statistics calculate correctly

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
# Windows: services.msc → MongoDB Server
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Seed Script Fails
```bash
# Check logs
npm run seed

# Common issues:
# 1. MongoDB not running → Start MongoDB
# 2. Port 27017 already in use → Change port in .env
# 3. Models not imported correctly → Check models folder
```

### Can't Login After Seeding
```
1. Clear app cache
2. Check credentials: student1 / password123
3. Ensure backend is running on correct port (5000)
4. Check MONGODB_URI in .env
```

### Data Not Showing in Frontend
```
1. Verify backend is running: http://localhost:5000
2. Check network tab in browser
3. Verify JWT token is being sent
4. Check AsyncStorage has valid token
5. Look at backend logs for errors
```

---

## 📝 Command Reference

```bash
# Development
npm start              # Start backend
npm run dev            # Start with nodemon
npm run seed           # Seed database
npx expo start         # Start frontend

# Production
npm run build          # Build for production
npm run seed           # Seed production database

# Cleanup
# Delete backend/.env and recreate it
# Run: npm run seed
```

---

## 📞 Support

If you encounter issues:
1. Check MongoDB is running
2. Verify .env file exists and has correct values
3. Clear and reseed database
4. Restart backend server
5. Clear frontend cache and restart

---

**Happy Seeding! 🌱** 

All data is ready for testing! 🚀
