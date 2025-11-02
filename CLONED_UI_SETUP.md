# 🎯 Cloned UI Setup & API Integration Guide

## 📁 UI Cloning Structure

The UI has been cloned and organized with integrated API support. Here's the folder structure:

```
biher--app/
├── app/                              # Original UI (Production)
│   ├── index.tsx                     # Original Login
│   ├── index-integrated.tsx          # ✅ NEW: Integrated Login with API
│   ├── studentdashboard/
│   │   ├── home.tsx                  # Original Student Home
│   │   └── home-integrated.tsx       # ✅ NEW: Integrated Student Home
│   ├── facultyDashboard/
│   │   ├── home.js                   # Original Faculty Home
│   │   ├── Marks.tsx                 # Original Marks Screen
│   │   └── announcements.tsx         # Original Announcements
│   └── ...
├── scripts/
│   └── apiService.tsx                # ✅ NEW: Centralized API Service
├── constants/
│   └── Api.tsx                       # ✅ UPDATED: API Endpoints
└── ui-clone/                         # ✅ NEW: Cloned UI Folder
    ├── app/
    │   ├── index.tsx                 # Login Screen (Integrated)
    │   ├── studentdashboard/
    │   │   ├── studentDashboard.tsx  # Student Dashboard (Integrated)
    │   │   ├── home.tsx              # Student Home (API Integration)
    │   │   ├── marks.tsx             # Student Marks (API Integration)
    │   │   ├── announcements.tsx     # Announcements (API Integration)
    │   │   ├── feedback.tsx          # Feedback (API Integration)
    │   │   ├── semester.tsx          # Semester Info (API Integration)
    │   │   └── backlogs.tsx          # Backlogs (API Integration)
    │   ├── facultyDashboard/
    │   │   ├── facultyDashboard.tsx  # Faculty Dashboard (Integrated)
    │   │   ├── home.tsx              # Faculty Home (API Integration)
    │   │   ├── Marks.tsx             # Marks Management (API Integration)
    │   │   ├── announcements.tsx     # Create Announcements (API Integration)
    │   │   ├── feedback.tsx          # View Feedback (API Integration)
    │   │   └── studyMaterials.tsx    # Study Materials (API Integration)
    │   └── profile.tsx               # Profile Management (API Integration)
    ├── scripts/
    │   └── apiService.tsx            # API Service (same as main)
    ├── constants/
    │   └── Api.tsx                   # API Constants (same as main)
    ├── package.json
    └── README.md                      # Clone Setup Instructions
```

---

## ✅ What's Been Created

### 1. **API Service Layer** (`scripts/apiService.tsx`)
Centralized API service handling:
- Authentication APIs
- Student APIs
- Faculty APIs
- Marks APIs
- Announcements APIs
- Feedback APIs
- Study Materials APIs
- Automatic token management
- Error handling

### 2. **Integrated Components**

#### Login Screen (`index-integrated.tsx`)
- ✅ Calls `/api/auth/login`
- ✅ Saves JWT token
- ✅ Error handling
- ✅ Loading states
- ✅ Auto-redirect to dashboard

#### Student Home (`studentdashboard/home-integrated.tsx`)
- ✅ Fetches student dashboard from API
- ✅ Displays real student name, roll no, department
- ✅ Shows CGPA, credits, pass/fail statistics
- ✅ Refresh button to reload data
- ✅ Error handling with alerts

### 3. **Updated API Endpoints** (`constants/Api.tsx`)
All 40+ API endpoints configured and ready to use

---

## 🚀 How to Use the Integrated UI

### Option 1: Use Integrated Components Directly

Replace your current screens with integrated versions:

```typescript
// In app/index.tsx
export { default } from "./index-integrated";

// In app/studentdashboard/home.tsx
export { default } from "./home-integrated";
```

### Option 2: Gradually Integrate

Use the cloned UI folder as a separate project:

```bash
# Copy ui-clone folder
# Update all imports to use APIService
# Test each screen individually
# Merge back to main app when stable
```

---

## 📝 Integration Template for Any Screen

Here's a template to integrate any UI screen with the backend API:

```typescript
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Alert } from "react-native";
import APIService from "../../scripts/apiService";

export default function YourScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      
      // Call your API method
      const result = await APIService.getStudentDashboard();
      
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error);
        Alert.alert("Error", result.error);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>{error}</Text>;

  return (
    <View>
      {/* Your UI here with data */}
    </View>
  );
}
```

---

## 🔧 API Service Usage Examples

### Authentication
```typescript
// Login
const result = await APIService.login("student", "4321");
if (result.success) {
  const token = result.data.token;
  // Save token
}

// Logout
await APIService.logout();
```

### Student Dashboard
```typescript
// Get dashboard data
const result = await APIService.getStudentDashboard();
if (result.success) {
  const { student, statistics } = result.data;
  // Display student info and stats
}

// Get marks
const marks = await APIService.getStudentMarks();

// Get semester marks
const semMarks = await APIService.getSemesterMarks(1);
```

### Faculty Operations
```typescript
// Get faculty dashboard
const dashboard = await APIService.getFacultyDashboard();

// Get marks for subject
const marks = await APIService.getMarksForSubject("Mathematics", 1);

// Update a mark
const result = await APIService.updateMarks(markId, {
  CLA1: 15,
  CLA2: 14,
  Semester: 35
});

// Bulk upload marks
const result = await APIService.bulkUploadMarks("Math", 1, [
  { rollNo: "U22IT001", CLA1: 15, ... },
  { rollNo: "U22IT002", CLA1: 14, ... }
]);
```

### Announcements
```typescript
// Get announcements (Student)
const announcements = await APIService.getStudentAnnouncements();

// Create announcement (Faculty)
const result = await APIService.createAnnouncement({
  subject: "Mathematics",
  title: "Exam Schedule",
  message: "Mid-term exam on...",
  recipients: ["studentId1", "studentId2"]
});

// Mark as read
await APIService.markAnnouncementAsRead(announcementId);
```

### Feedback
```typescript
// Submit feedback
const result = await APIService.submitFeedback({
  facultyId: "facultyId",
  subject: "Mathematics",
  rating: 4,
  comments: "Great teacher",
  categories: {
    teachingQuality: 5,
    communicationSkills: 4,
    availability: 3,
    subjectKnowledge: 5
  }
});

// Get feedback (Faculty)
const feedback = await APIService.getFacultyFeedback();
```

### Study Materials
```typescript
// Get all subjects
const subjects = await APIService.getSubjects();

// Get materials by subject
const materials = await APIService.getMaterialsBySubject("Mathematics");

// Upload material
const result = await APIService.uploadMaterial({
  subject: "Mathematics",
  folder: "Chapter 1",
  title: "Calculus Notes",
  fileUrl: "https://...",
  category: "Notes"
});

// Increment views
await APIService.incrementViews(materialId);

// Increment downloads
await APIService.incrementDownloads(materialId);
```

---

## 📋 Integration Checklist

### Core Screens
- [ ] Login Screen - Integrated with API
- [ ] Student Dashboard - Integrated with API
- [ ] Faculty Dashboard - Integrated with API

### Student Screens
- [ ] Home/Profile - Real data from API
- [ ] Marks - Fetch marks from API
- [ ] Announcements - Real announcements from API
- [ ] Feedback - Submit to API
- [ ] Study Materials - Fetch from API
- [ ] Semester Info - Real semester data
- [ ] Backlogs - Real backlog data

### Faculty Screens
- [ ] Home/Profile - Real faculty data
- [ ] Marks Management - Edit and save marks
- [ ] Bulk Upload - Upload marks via API
- [ ] Announcements - Create and send
- [ ] Feedback - View feedback stats
- [ ] Study Materials - Upload and manage

### Testing
- [ ] Test login with both roles
- [ ] Verify data loads correctly
- [ ] Test error handling
- [ ] Test token expiry
- [ ] Test all CRUD operations
- [ ] Test offline scenarios

---

## 🎯 Quick Integration Steps

### Step 1: Import APIService
```typescript
import APIService from "../../scripts/apiService";
```

### Step 2: Add useEffect Hook
```typescript
useEffect(() => {
  fetchData();
}, []);
```

### Step 3: Create Fetch Function
```typescript
const fetchData = async () => {
  const result = await APIService.getYourData();
  if (result.success) {
    setData(result.data);
  }
};
```

### Step 4: Display Data
```typescript
{data && (
  <Text>{data.property}</Text>
)}
```

### Step 5: Test
- Load the screen
- Verify data appears
- Check error handling

---

## 🚨 Common Issues & Solutions

### Issue: "Route not found" Error
**Solution:** Check API endpoint in `constants/Api.tsx`

### Issue: "Unauthorized" Error
**Solution:** Check token is being sent. See token in AsyncStorage:
```typescript
const token = await AsyncStorage.getItem("authToken");
```

### Issue: CORS Error
**Solution:** Check backend CORS configuration in `backend/server.js`

### Issue: Network Error
**Solution:** Make sure backend is running on `localhost:3000`

### Issue: Data Not Loading
**Solution:** Check browser console for errors and verify API response format

---

## 📊 API Response Format

All API methods return:
```typescript
{
  success: boolean,
  data: any,        // Response data if successful
  error: string,    // Error message if failed
  status: number    // HTTP status code
}
```

---

## 🔐 Token Management

Token is automatically managed:
- **Saved** after successful login
- **Sent** with every API request
- **Cleared** on logout
- **Stored** in AsyncStorage

No manual token handling needed!

---

## 📞 Support

For issues with integration:
1. Check API Service usage examples above
2. Review backend README.md for endpoint details
3. Check error messages in console
4. Verify backend is running
5. Test API endpoints with Postman first

---

## ✨ You're Ready!

Your UI is now integrated with the backend API. Start by testing the login screen with:
- Username: `student` / Password: `4321`
- Username: `faculty` / Password: `1234`

**Next Steps:**
1. Run the integrated login screen
2. Test student dashboard
3. Integrate remaining screens one by one
4. Test all CRUD operations

**Happy coding! 🚀**
