# Quick API Integration Guide

## 🚀 Quick Start - How to Integrate an API Call

### Step 1: Import the Hook
```typescript
import useApi from "../../scripts/UseApi";
```

### Step 2: Initialize in Component
```typescript
const { getFunctionName, loading, error } = useApi();
```

### Step 3: Fetch Data
```typescript
useEffect(() => {
  const fetchData = async () => {
    const { data, error } = await getFunctionName();
    if (error) {
      Alert.alert("Error", error);
    } else {
      setData(data);
    }
  };
  fetchData();
}, []);
```

### Step 4: Display Results
```typescript
if (loading) return <ActivityIndicator />;
if (error) return <Text>Error: {error}</Text>;
return <View>{/* Show your data */}</View>;
```

---

## 📚 Available API Functions

### Authentication
- `login(username, password)` - Returns: `{ token, user }`
- `logout()` - Clear session

### Student Endpoints
- `getStudentDashboard()` - Dashboard stats
- `getStudentProfile()` - Student info
- `getAllMarks()` - All semester marks
- `getSemesterMarks(sem: number)` - Specific semester
- `getStudentBacklogs()` - Failed subjects
- `getSemesterDetails(sem: number)` - Semester info
- `getMarksStats()` - Mark statistics

### Faculty Endpoints
- `getFacultyDashboard()` - Dashboard stats
- `getFacultyProfile()` - Faculty info
- `getMarksForSubject(filters?)` - Subject marks
- `updateMarks(markId, data)` - Update a mark
- `bulkUploadMarks(data)` - Upload multiple marks

### Announcements
- `getStudentAnnouncements()` - Get announcements (student)
- `getFacultyAnnouncements()` - Get announcements (faculty)
- `createAnnouncement(data)` - Create new
- `updateAnnouncement(id, data)` - Update
- `deleteAnnouncement(id)` - Delete
- `markAnnouncementAsRead(id)` - Mark as read

### Feedback
- `getFacultyList()` - List all faculty
- `submitFeedback(data)` - Submit feedback
- `getFacultyFeedback()` - Received feedback (faculty)
- `deleteFeedback(id)` - Delete feedback

### Study Materials
- `getStudyMaterials()` - Get all materials
- `getAllSubjects()` - List subjects
- `getMaterialsBySubject(subject)` - By subject
- `uploadStudyMaterial(data)` - Upload material
- `updateStudyMaterial(id, data)` - Update
- `deleteStudyMaterial(id)` - Delete
- `recordMaterialView(id)` - Track view
- `recordMaterialDownload(id)` - Track download

---

## 💡 Common Patterns

### Pattern 1: Simple List Display
```typescript
const [items, setItems] = useState([]);
const { getStudyMaterials, loading, error } = useApi();

useEffect(() => {
  const fetch = async () => {
    const { data } = await getStudyMaterials();
    if (data) setItems(data);
  };
  fetch();
}, []);

return (
  <FlatList
    data={items}
    renderItem={({ item }) => <Text>{item.title}</Text>}
  />
);
```

### Pattern 2: Form Submission
```typescript
const [loading, setLoading] = useState(false);
const { submitFeedback } = useApi();

const handleSubmit = async () => {
  setLoading(true);
  const { data, error } = await submitFeedback(formData);
  setLoading(false);
  
  if (error) {
    Alert.alert("Failed", error);
  } else {
    Alert.alert("Success", "Feedback submitted!");
  }
};

return (
  <TouchableOpacity onPress={handleSubmit} disabled={loading}>
    {loading ? <Spinner /> : <Text>Submit</Text>}
  </TouchableOpacity>
);
```

### Pattern 3: Edit/Update
```typescript
const handleUpdate = async () => {
  const { data, error } = await updateMarks(markId, newData);
  
  if (error) {
    Alert.alert("Update Failed", error);
  } else {
    Alert.alert("Success", "Updated!");
    // Refresh list
  }
};
```

### Pattern 4: Delete with Confirmation
```typescript
const handleDelete = () => {
  Alert.alert(
    "Delete?",
    "Are you sure?",
    [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          const { error } = await deleteAnnouncement(id);
          if (error) {
            Alert.alert("Failed", error);
          } else {
            Alert.alert("Success", "Deleted!");
            // Refresh
          }
        }
      }
    ]
  );
};
```

---

## ⚡ Error Handling Patterns

### Global Error Alert
```typescript
const handleError = (error: string) => {
  Alert.alert(
    "Error",
    error || "Something went wrong. Please try again.",
    [{ text: "OK" }]
  );
};
```

### Network Error Check
```typescript
if (error?.includes("network")) {
  Alert.alert("Connection", "Please check your internet connection");
}
```

### Toast Notification (Alternative)
```typescript
import Toast from 'react-native-toast-message';

Toast.show({
  type: 'error',
  text1: 'Failed',
  text2: error
});
```

---

## 🔄 Loading States

### Spinner in Button
```typescript
<TouchableOpacity disabled={loading}>
  {loading ? (
    <ActivityIndicator color="#fff" size="small" />
  ) : (
    <Text>Submit</Text>
  )}
</TouchableOpacity>
```

### Overlay Spinner
```typescript
{loading && (
  <View style={styles.loadingOverlay}>
    <ActivityIndicator size="large" color="#007AFF" />
  </View>
)}
```

### Skeleton Loading
```typescript
{loading ? (
  <SkeletonLoader />
) : (
  <DataView data={items} />
)}
```

---

## 📝 Data Mapping

### Student Dashboard Response
```typescript
{
  cgpa: 3.5,
  totalCredits: 120,
  obtainedCredits: 110,
  semester: 6,
  // ... more fields
}
```

### Announcements Response
```typescript
{
  id: "...",
  title: "...",
  message: "...",
  isUrgent: false,
  readBy: [...],
  createdAt: "...",
  // ... more fields
}
```

### Study Materials Response
```typescript
{
  id: "...",
  subject: "...",
  folder: "...",
  title: "...",
  fileUrl: "...",
  views: 10,
  downloads: 5,
  // ... more fields
}
```

---

## ✅ Testing Your Integration

### 1. Check Console
```typescript
console.log("Data:", data);
console.log("Error:", error);
console.log("Loading:", loading);
```

### 2. Add Test Button
```typescript
<Button title="Test API" onPress={async () => {
  const { data, error } = await getStudentDashboard();
  console.log({ data, error });
  Alert.alert("Result", JSON.stringify(data || error));
}} />
```

### 3. Use React DevTools
- Install Flipper
- Add Redux DevTools for state debugging

---

## 🛠️ Troubleshooting

### Issue: "No authentication token found"
**Solution:** Ensure user is logged in first. Check AsyncStorage has `authToken`.

### Issue: 401 Unauthorized
**Solution:** Token expired. User needs to login again.

### Issue: CORS Error
**Solution:** Backend CORS is misconfigured. Check `backend/server.js`.

### Issue: Timeout
**Solution:** Backend is down or network is slow. Check backend server status.

### Issue: Data not displaying
**Solution:** 
1. Check API response format matches your expectations
2. Add console.logs to debug
3. Verify endpoint is correct in `constants/Api.ts`

---

## 📋 Integration Checklist

- [ ] Import `useApi` hook
- [ ] Extract functions, loading, error state
- [ ] Add useEffect to fetch data on mount
- [ ] Handle loading state with spinner
- [ ] Handle error state with alert
- [ ] Display data in JSX
- [ ] Add error handling for edge cases
- [ ] Test with demo credentials
- [ ] Test error scenarios (network offline)
- [ ] Verify data updates properly

---

## 🎯 Next: Integrate Your Page

Ready to integrate an API? Follow these steps:

1. **Identify the page/component** you want to integrate
2. **Find the required API function** in the list above
3. **Follow the patterns** shown in this guide
4. **Test with demo credentials** (student/1234 or faculty/1234)
5. **Report issues** in the integration status

Happy integrating! 🚀
