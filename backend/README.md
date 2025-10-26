# BIHER College Management System - Backend API

A complete Express.js and MongoDB backend API for the BIHER (Bharath Institute of Higher Education and Research) College Management System.

## 📋 Project Structure

```
backend/
├── models/              # MongoDB Schemas
│   ├── User.js
│   ├── Student.js
│   ├── Faculty.js
│   ├── Marks.js
│   ├── Announcement.js
│   ├── Feedback.js
│   └── StudyMaterial.js
├── controllers/         # Business Logic
│   ├── authController.js
│   ├── studentController.js
│   ├── facultyController.js
│   ├── marksController.js
│   ├── announcementController.js
│   ├── feedbackController.js
│   └── studyMaterialController.js
├── routes/             # API Endpoints
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── facultyRoutes.js
│   ├── marksRoutes.js
│   ├── announcementRoutes.js
│   ├── feedbackRoutes.js
│   └── studyMaterialRoutes.js
├── middleware/         # Custom Middleware
│   └── auth.js
├── server.js          # Main Server File
└── package.json
```

## 🚀 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/biher-college
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:19006,http://localhost:8081
```

### 3. MongoDB Setup
Make sure MongoDB is running locally or update `MONGODB_URI` with your remote connection string.

### 4. Start Server
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The server will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/login` | User login | No |
| POST | `/register` | User registration | No |
| POST | `/logout` | User logout | Yes |

**Login Request:**
```json
{
  "username": "student",
  "password": "4321"
}
```

**Register Request:**
```json
{
  "username": "new_student",
  "email": "student@example.com",
  "password": "password123",
  "userType": "student",
  "rollNo": "U16IT001",
  "name": "John Doe",
  "department": "IT"
}
```

---

### Faculty Routes (`/api/faculty`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| GET | `/dashboard` | Get faculty dashboard | Yes (Faculty) |
| GET | `/profile` | Get faculty profile | Yes (Faculty) |
| PUT | `/profile` | Update faculty profile | Yes (Faculty) |

---

### Marks Routes (`/api/marks`)

#### Faculty Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/subject?subject=Math&semester=1` | Get marks for a subject |
| PUT | `/:markId` | Update marks |
| POST | `/bulk-upload` | Bulk upload marks |

#### Student Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/student/all` | Get all student marks |
| GET | `/student/semester/:semester` | Get marks for specific semester |
| GET | `/student/stats` | Get student statistics |

**Update Marks Request:**
```json
{
  "CLA1": 15,
  "CLA2": 14,
  "CLA3": 16,
  "A1": 10,
  "A2": 9,
  "A3": 11,
  "Internal": 45,
  "Semester": 35,
  "Final": 75
}
```

---

### Announcements Routes (`/api/announcements`)

#### Student Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/student` | Get student announcements |
| PUT | `/:id/read` | Mark announcement as read |

#### Faculty Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faculty` | Get faculty announcements |
| POST | `/` | Create announcement |
| PUT | `/:id` | Update announcement |
| DELETE | `/:id` | Delete announcement |

**Create Announcement Request:**
```json
{
  "subject": "Mathematics",
  "title": "Mid-semester exam scheduled",
  "message": "The mid-semester exam for Mathematics will be on...",
  "recipients": ["student_id_1", "student_id_2"],
  "semester": 1,
  "department": "IT",
  "isUrgent": true
}
```

---

### Feedback Routes (`/api/feedback`)

#### Student Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faculty-list` | Get all faculty |
| POST | `/submit` | Submit feedback |
| DELETE | `/:id` | Delete feedback |

#### Faculty Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faculty` | Get faculty feedback |

**Submit Feedback Request:**
```json
{
  "facultyId": "faculty_id",
  "subject": "Mathematics",
  "rating": 4,
  "comments": "Great teacher, very helpful",
  "categories": {
    "teachingQuality": 5,
    "communicationSkills": 4,
    "availability": 3,
    "subjectKnowledge": 5
  },
  "anonymous": false,
  "semester": 1
}
```

---

### Study Materials Routes (`/api/study-materials`)

#### Student Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/subjects` | Get all subjects |
| GET | `/student?subject=Math` | Get materials by subject |
| GET | `/subject/:subject` | Get materials grouped by folder |
| PUT | `/:id/view` | Increment views |
| PUT | `/:id/download` | Increment downloads |

#### Faculty Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload` | Upload study material |
| PUT | `/:id` | Update material |
| DELETE | `/:id` | Delete material |

**Upload Material Request:**
```json
{
  "subject": "Mathematics",
  "folder": "Chapter 1",
  "title": "Introduction to Calculus",
  "description": "Basic concepts of calculus",
  "category": "Notes",
  "link": "https://example.com/video",
  "fileUrl": "https://example.com/file.pdf",
  "fileName": "calculus_notes.pdf"
}
```

---

### Student Routes (`/api/student`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard` | Get student dashboard |
| GET | `/profile` | Get student profile |
| PUT | `/profile` | Update student profile |
| GET | `/backlogs` | Get student backlogs |
| GET | `/semester/:semester` | Get semester information |

---

## 🔐 Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

Token is obtained from login response and valid for 7 days.

---

## 📊 Database Models

### User Schema
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  userType: String ("student" | "faculty"),
  rollNo: String (for students),
  facultyId: String (for faculty),
  isActive: Boolean,
  lastLogin: Date
}
```

### Student Schema
```javascript
{
  userId: ObjectId,
  rollNo: String (unique),
  name: String,
  email: String,
  department: String,
  semester: Number,
  batch: Number,
  gpa: Number,
  cgpa: Number,
  totalCredits: Number,
  obtainedCredits: Number
}
```

### Faculty Schema
```javascript
{
  userId: ObjectId,
  facultyId: String (unique),
  name: String,
  designation: String,
  department: String,
  specialization: String,
  rating: Number (0-5),
  subjects: [String]
}
```

### Marks Schema
```javascript
{
  studentId: ObjectId,
  facultyId: ObjectId,
  subject: String,
  semester: Number,
  CLA1-3: Number,
  A1-3: Number,
  Internal: Number,
  Semester: Number,
  Final: Number,
  grade: String,
  passStatus: String
}
```

---

## 🛠️ Common API Responses

### Success Response (200)
```json
{
  "message": "Operation successful",
  "data": {...}
}
```

### Error Response (4xx/5xx)
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## 🔍 Sample Credentials for Testing

**Student Login:**
- Username: `student`
- Password: `4321`

**Faculty Login:**
- Username: `faculty`
- Password: `1234`

---

## 📝 Notes

1. All API endpoints return JSON responses
2. POST/PUT requests should include `Content-Type: application/json` header
3. File uploads are handled separately with appropriate middleware
4. JWT tokens expire after 7 days
5. Password hashing uses bcryptjs with 10 salt rounds

---

## 🚨 Error Handling

The API implements comprehensive error handling with appropriate HTTP status codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found (resource not found)
- `500` - Internal Server Error

---

## 📞 Support

For issues or questions, please refer to the main project documentation or contact the development team.
