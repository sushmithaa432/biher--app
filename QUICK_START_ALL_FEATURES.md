# 🚀 QUICK START - TEST ALL FEATURES

## Prerequisites
```bash
# Make sure backend is running
cd backend
npm start  # Should run on http://localhost:5000

# Make sure frontend is running
cd ..
npx expo start
```

---

## 👤 Test Credentials

### Student Login
```
Username: student1
Password: password123
```

### Faculty Login
```
Username: faculty1
Password: password123
```

---

## 📱 STUDENT FEATURES TO TEST

### 1. **Dashboard Home**
- ✅ Check student profile (name, rollNo, department)
- ✅ Check CGPA and credits displayed
- ✅ Check if dashboard loads properly

**File:** `app/studentdashboard/home.tsx`

### 2. **Announcements** 
- ✅ View all announcements
- ✅ Use filter tabs: All/Read/Unread
- ✅ Click "Mark as Read" button
- ✅ Verify unread count updates
- ✅ See urgent announcements highlighted

**File:** `app/studentdashboard/announcements.tsx`

**Test Steps:**
1. Login as student
2. Go to Announcements tab
3. Click on "Unread" filter
4. Click "Mark as Read" button
5. Filter should update

### 3. **Feedback**
- ✅ Click "Submit Feedback" button
- ✅ Select a faculty from list
- ✅ Rate Teaching Quality (1-5 stars)
- ✅ Rate Communication Skills
- ✅ Rate Availability
- ✅ Rate Subject Knowledge
- ✅ Add comments (optional)
- ✅ Check "Submit Anonymously"
- ✅ Click Submit and see success alert

**File:** `app/studentdashboard/feedback.tsx`

**Test Steps:**
1. Login as student
2. Go to Feedback tab
3. Click "Submit Feedback"
4. Select faculty
5. Fill in all ratings
6. Click Submit

### 4. **Study Materials**
- ✅ View all study materials
- ✅ Filter by subject using tabs
- ✅ Click "View" button and see confirmation
- ✅ Click "Download" button and see tracking
- ✅ Check views/downloads counter updates

**File:** `app/studentdashboard/studyMaterials.tsx`

**Test Steps:**
1. Login as student
2. Go to Study Materials
3. Click subject tab
4. Click View/Download buttons
5. Check counters in UI

### 5. **Credits**
- ✅ View semester-wise credit breakdown
- ✅ Check CGPA calculation
- ✅ See total credits

**File:** `app/studentdashboard/credits.tsx`

### 6. **Backlogs**
- ✅ View list of failed subjects
- ✅ Check retry attempts
- ✅ See subject details

**File:** `app/studentdashboard/backlogs.tsx`

### 7. **Performance**
- ✅ View performance charts
- ✅ Check GPA trends
- ✅ See subject-wise performance

**File:** `app/studentdashboard/overallPerformance.tsx`

---

## 👨‍🏫 FACULTY FEATURES TO TEST

### 1. **Dashboard Home**
- ✅ Check faculty profile (name, department, contact)
- ✅ Check overall pass percentage
- ✅ Check average marks
- ✅ Check total students and subjects

**File:** `app/facultyDashboard/home.js`

### 2. **Announcements**
- ✅ **CREATE:** Click "+ New Announcement"
  - Enter title
  - Enter message
  - Select semester(s)
  - Check "Mark as Urgent"
  - Click Create
  
- ✅ **READ:** View all announcements in list

- ✅ **UPDATE:** Click pencil icon
  - Modify title/message
  - Click Update
  
- ✅ **DELETE:** Click trash icon
  - Confirm deletion

**File:** `app/facultyDashboard/announcements.tsx`

**Test Steps:**
1. Login as faculty
2. Go to Announcements
3. Click "New Announcement"
4. Fill form and create
5. Try editing one
6. Try deleting one

### 3. **Feedback**
- ✅ View statistics dashboard
  - Overall rating (0-5)
  - Total feedback count
  - Category-wise averages
  
- ✅ View individual feedback cards
  - Student name or "Anonymous"
  - Rating badge
  - Comments
  - Category breakdown

**File:** `app/facultyDashboard/feedback.tsx`

**Test Steps:**
1. Login as faculty
2. Go to Feedback tab
3. Check statistics at top
4. Scroll to see individual feedback

### 4. **Marks**
- ✅ **READ:** Select subject and view student marks
  
- ✅ **UPDATE:** 
  - Click Edit button
  - Modify internal marks
  - Modify semester marks
  - Click Save
  
- ✅ View statistics:
  - Total students
  - Average total marks
  - Pass percentage

**File:** `app/facultyDashboard/Marks.tsx`

**Test Steps:**
1. Login as faculty
2. Go to Marks
3. Select subject
4. Click Edit
5. Change some marks
6. Click Save
7. Verify changes saved

---

## 🔄 API INTEGRATION TEST MATRIX

| Feature | API Call | Status |
|---------|----------|--------|
| Login | `POST /api/auth/login` | ✅ |
| Student Announcements | `GET /api/announcements/student` | ✅ |
| Mark as Read | `PUT /api/announcements/{id}/read` | ✅ |
| Faculty Announcements CRUD | `POST/GET/PUT/DELETE /api/announcements/faculty` | ✅ |
| Student Feedback | `POST /api/feedback/submit` | ✅ |
| Faculty Feedback | `GET /api/feedback/faculty` | ✅ |
| Study Materials | `GET /api/study-materials/*` | ✅ |
| Track Views/Downloads | `PUT /api/study-materials/{id}/view\|download` | ✅ |
| Student Marks | `GET /api/marks/student` | ✅ |
| Faculty Marks | `GET/PUT /api/marks/*` | ✅ |
| Credits | `GET /api/student/credits` | ✅ |
| Backlogs | `GET /api/student/backlogs` | ✅ |
| Performance | `GET /api/student/marks` | ✅ |

---

## 🧪 MANUAL TEST SCENARIOS

### Scenario 1: Student Workflow
```
1. Login as student1
2. Check dashboard
3. View announcements
4. Submit feedback to a faculty
5. View study materials
6. Check credits/performance
```

### Scenario 2: Faculty Workflow
```
1. Login as faculty1
2. Check dashboard
3. Create announcement
4. Edit the announcement
5. View received feedback
6. Edit student marks
7. Save marks
```

### Scenario 3: Error Handling
```
1. Try login with wrong password → Should show error
2. Try submit feedback without selecting faculty → Should show error
3. Try create announcement without title → Should show error
4. Check loading indicators appear
5. Check error messages are clear
```

---

## ✅ SUCCESS INDICATORS

✅ All screens load without errors
✅ Data displays correctly
✅ API calls complete (check network tab)
✅ Loading indicators appear briefly
✅ Success messages show after create/update/delete
✅ Error messages are user-friendly
✅ Filters and searches work
✅ Statistics calculate correctly
✅ Icons and UI look good
✅ No console errors

---

## 🐛 TROUBLESHOOTING

### Issue: Login fails
- Check backend is running: `npm start` in backend folder
- Verify credentials are correct
- Check network tab for API errors

### Issue: Data not loading
- Check backend is running
- Check AsyncStorage has valid token
- Look at network tab for failed requests
- Check console for errors

### Issue: Button clicks not working
- Check loading state - wait for spinner to disappear
- Check if form fields are required (validation errors)
- Look at console for any JS errors

### Issue: API errors
- Check backend response in network tab
- Verify user is authenticated (token in header)
- Check database has required data
- Look at backend logs for details

---

## 📊 CHECKLIST FOR COMPLETION

- [ ] All 9 components load without errors
- [ ] Student can login and see dashboard
- [ ] Faculty can login and see dashboard
- [ ] Announcements can be viewed
- [ ] Announcements can be marked as read
- [ ] Feedback can be submitted
- [ ] Faculty can create/edit/delete announcements
- [ ] Faculty can view feedback statistics
- [ ] Study materials can be viewed and tracked
- [ ] Marks can be edited and saved
- [ ] All errors handled gracefully
- [ ] Loading states show correctly
- [ ] Success messages appear
- [ ] UI looks professional and responsive
- [ ] No console errors during testing

---

## 🎯 NEXT STEPS AFTER VERIFICATION

1. ✅ Test all features listed above
2. ✅ Verify no console errors
3. ✅ Check network requests are successful
4. ✅ Confirm data persists across app restarts
5. ✅ Deploy to staging for team review
6. ✅ Gather user feedback
7. ✅ Make refinements
8. ✅ Deploy to production

---

**Happy Testing! 🚀**
