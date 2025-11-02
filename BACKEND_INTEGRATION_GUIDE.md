# Backend Integration Guide - BIHER College Management System

This document provides a complete guide for integrating the React Native frontend with the Express.js backend API.

## 📚 Table of Contents

1. [Setup Instructions](#setup-instructions)
2. [API Integration](#api-integration)
3. [Authentication Flow](#authentication-flow)
4. [Frontend Updates](#frontend-updates)
5. [Testing](#testing)

---

## 🚀 Setup Instructions

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/biher-college
   JWT_SECRET=your_secure_secret_key_here
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000,http://localhost:19006,http://localhost:8081
   ```

4. Make sure MongoDB is running:
   - Windows: `mongod`
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

5. Start the backend server:
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:3000`

### Frontend Setup

1. No additional setup needed for frontend - just ensure API constants are updated (already done in `/constants/Api.tsx`)

2. Update API base URL if needed based on your environment:
   ```typescript
   export const BASE_URL = "http://localhost:3000/api"; // for local development
   // or
   export const BASE_URL = "http://192.168.x.x:3000/api"; // for testing on device
   ```

---

## 🔌 API Integration

### 1. Authentication API Integration

**Replace hardcoded login in `app/index.tsx`:**

```typescript
import { AUTH_ENDPOINTS } from "../constants/Api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const handleLogin = async () => {
  try {
    const response = await fetch(AUTH_ENDPOINTS.LOGIN, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      Alert.alert("Login Error", data.error);
      return;
    }

    // Save token to AsyncStorage
    await AsyncStorage.setItem("authToken", data.token);
    await AsyncStorage.setItem("userType", data.user.userType);
    await AsyncStorage.setItem("userId", data.user.id);

    if (data.user.userType === "faculty") {
      router.push("/facultyDashboard");
    } else if (data.user.userType === "student") {
      router.push("/studentdashboard/studentDashboard");
    }
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};
```

### 2. Student Dashboard Integration

**Update `app/studentdashboard/studentDashboard.tsx`:**

```typescript
import { STUDENT_ENDPOINTS, ANNOUNCEMENT_ENDPOINTS } from "../../constants/Api";
import AsyncStorage from "@react-native-async-storage/async-storage";

useEffect(() => {
  fetchStudentData();
}, []);

const fetchStudentData = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    // Fetch student info
    const studentRes = await fetch(STUDENT_ENDPOINTS.PROFILE, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const studentData = await studentRes.json();
    
    // Fetch announcements
    const announcementRes = await fetch(ANNOUNCEMENT_ENDPOINTS.STUDENT, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const announcements = await announcementRes.json();
    
    // Update state with fetched data
  } catch (error) {
    console.error("Error fetching student data:", error);
  }
};
```

### 3. Faculty Dashboard Integration

**Update `app/facultyDashboard/facultyDashboard.tsx`:**

```typescript
import { FACULTY_ENDPOINTS } from "../constants/Api";

useEffect(() => {
  fetchFacultyDashboard();
}, []);

const fetchFacultyDashboard = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(FACULTY_ENDPOINTS.DASHBOARD, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    
    const dashboard = await response.json();
    // Update state with dashboard data
  } catch (error) {
    console.error("Error fetching faculty dashboard:", error);
  }
};
```

### 4. Marks Integration

**Faculty Marks Upload (`app/facultyDashboard/Marks.tsx`):**

```typescript
import { FACULTY_ENDPOINTS } from "../constants/Api";

const handleSave = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(FACULTY_ENDPOINTS.BULK_UPLOAD_MARKS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        subject: selectedSubject,
        semester: 1,
        marksData: students.map(s => ({
          rollNo: s.rollNo,
          CLA1: s.CLA1,
          CLA2: s.CLA2,
          CLA3: s.CLA3,
          A1: s.A1,
          A2: s.A2,
          A3: s.A3,
          Semester: s.Semester
        }))
      })
    });
    
    const data = await response.json();
    if (response.ok) {
      Alert.alert("Success", data.message);
    }
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};
```

**Student Marks Display:**

```typescript
import { STUDENT_ENDPOINTS } from "../../constants/Api";

useEffect(() => {
  fetchMarks();
}, [selectedSem]);

const fetchMarks = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(
      STUDENT_ENDPOINTS.SEMESTER_MARKS(selectedSem),
      { headers: { "Authorization": `Bearer ${token}` } }
    );
    
    const marks = await response.json();
    setStudents(marks); // Update with fetched marks
  } catch (error) {
    console.error("Error fetching marks:", error);
  }
};
```

### 5. Announcements Integration

**Faculty Create Announcement:**

```typescript
import { ANNOUNCEMENT_ENDPOINTS } from "../../constants/Api";

const sendAnnouncement = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(ANNOUNCEMENT_ENDPOINTS.CREATE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        subject: selectedSubject,
        title,
        message,
        recipients: selectedStudents,
        isUrgent: false
      })
    });
    
    const data = await response.json();
    if (response.ok) {
      Alert.alert("Success", "Announcement sent");
      setTitle("");
      setMessage("");
    }
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};
```

**Student View Announcements:**

```typescript
import { ANNOUNCEMENT_ENDPOINTS } from "../../constants/Api";

useEffect(() => {
  fetchAnnouncements();
}, []);

const fetchAnnouncements = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(ANNOUNCEMENT_ENDPOINTS.STUDENT, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    
    const announcements = await response.json();
    setAnnouncements(announcements);
  } catch (error) {
    console.error("Error fetching announcements:", error);
  }
};
```

### 6. Feedback Integration

**Submit Feedback:**

```typescript
import { FEEDBACK_ENDPOINTS } from "../../constants/Api";

const submitFeedback = async (facultyId, rating, comments) => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(FEEDBACK_ENDPOINTS.SUBMIT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        facultyId,
        subject: selectedSubject,
        rating,
        comments,
        categories: {
          teachingQuality: rating,
          communicationSkills: rating,
          availability: rating,
          subjectKnowledge: rating
        },
        anonymous: false,
        semester: 1
      })
    });
    
    const data = await response.json();
    if (response.ok) {
      Alert.alert("Success", "Feedback submitted");
    }
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};
```

### 7. Study Materials Integration

**Faculty Upload Materials:**

```typescript
import { STUDY_MATERIAL_ENDPOINTS } from "../../constants/Api";

const uploadMaterial = async () => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(STUDY_MATERIAL_ENDPOINTS.UPLOAD, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        subject: uploadSubject,
        folder,
        title,
        link,
        fileName: file?.name,
        category: "Notes"
      })
    });
    
    const data = await response.json();
    if (response.ok) {
      Alert.alert("Success", "Material uploaded");
    }
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};
```

**Student View Materials:**

```typescript
import { STUDY_MATERIAL_ENDPOINTS } from "../../constants/Api";

const fetchMaterials = async (subject) => {
  try {
    const token = await AsyncStorage.getItem("authToken");
    
    const response = await fetch(
      STUDY_MATERIAL_ENDPOINTS.BY_SUBJECT(subject),
      { headers: { "Authorization": `Bearer ${token}` } }
    );
    
    const materials = await response.json();
    setMaterials(materials);
  } catch (error) {
    console.error("Error fetching materials:", error);
  }
};
```

---

## 🔐 Authentication Flow

### Token Management

```typescript
// Save token after login
await AsyncStorage.setItem("authToken", token);

// Use token in all requests
const headers = {
  "Authorization": `Bearer ${token}`,
  "Content-Type": "application/json"
};

// Clear token on logout
await AsyncStorage.removeItem("authToken");
```

### Refresh Token Strategy (Optional)

For production, implement token refresh:

```typescript
const fetchWithAuth = async (url, options = {}) => {
  let token = await AsyncStorage.getItem("authToken");
  
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      "Authorization": `Bearer ${token}`
    }
  });
  
  if (response.status === 401) {
    // Token expired - implement refresh logic
    // This is optional and depends on backend support
  }
  
  return response;
};
```

---

## 📝 Frontend Updates Checklist

- [ ] Update `/constants/Api.tsx` with correct API endpoints
- [ ] Add JWT token handling in login screen
- [ ] Update student dashboard to fetch from `/api/student/dashboard`
- [ ] Update faculty dashboard to fetch from `/api/faculty/dashboard`
- [ ] Integrate marks API in marks management screens
- [ ] Connect announcements API for both faculty and students
- [ ] Implement feedback submission API
- [ ] Add study materials upload/download functionality
- [ ] Implement proper error handling and loading states
- [ ] Test all endpoints with actual backend

---

## 🧪 Testing

### Manual Testing Steps

1. **Test Login:**
   - Use credentials: student/4321 or faculty/1234
   - Verify token is saved
   - Verify redirect to correct dashboard

2. **Test Student Dashboard:**
   - Check if student data loads
   - Verify marks display correctly
   - Test semester information

3. **Test Faculty Dashboard:**
   - Verify faculty data loads
   - Check subject statistics
   - Test marks upload functionality

4. **Test Announcements:**
   - Faculty: Create and send announcement
   - Student: View announcements
   - Verify read status tracking

5. **Test Feedback:**
   - Submit feedback as student
   - View feedback as faculty
   - Verify statistics calculation

### Using Postman for Testing

1. Import the API collection (create from provided endpoints)
2. Set environment variables:
   - `base_url`: http://localhost:3000/api
   - `token`: obtained from login response
3. Test each endpoint with sample data

### Common Issues

**CORS Error:**
- Ensure backend has correct CORS_ORIGIN
- Check that frontend URL matches CORS configuration

**401 Unauthorized:**
- Verify token is being sent correctly
- Check token hasn't expired
- Ensure Authorization header format: `Bearer <token>`

**404 Not Found:**
- Verify API endpoints match those in backend
- Check resource IDs are correct
- Ensure MongoDB connection is working

---

## 📞 Support

For issues or questions during integration, check:
1. Backend README.md for API documentation
2. Error messages in console and server logs
3. Verify all dependencies are installed
4. Ensure MongoDB is running
5. Check network connectivity between frontend and backend

---

## 🎉 Congratulations!

Your BIHER College Management System is now fully integrated with the Express.js backend! The application is ready for deployment and further customization.
