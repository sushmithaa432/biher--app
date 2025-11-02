// API Configuration
export const BASE_URL = "http://172.29.95.215:5000/api";

    
// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `${BASE_URL}/auth/login`,
  REGISTER: `${BASE_URL}/auth/register`,
  LOGOUT: `${BASE_URL}/auth/logout`,
};

// Student Endpoints
export const STUDENT_ENDPOINTS = {
  DASHBOARD: `${BASE_URL}/student/dashboard`,
  PROFILE: `${BASE_URL}/student/profile`,
  BACKLOGS: `${BASE_URL}/student/backlogs`,
  SEMESTER: (sem: number) => `${BASE_URL}/student/semester/${sem}`,
  MARKS: `${BASE_URL}/marks/student/all`,
  SEMESTER_MARKS: (sem: number) => `${BASE_URL}/marks/student/semester/${sem}`,
  STATS: `${BASE_URL}/marks/student/stats`,
};

// Faculty Endpoints
export const FACULTY_ENDPOINTS = {
  DASHBOARD: `${BASE_URL}/faculty/dashboard`,
  PROFILE: `${BASE_URL}/faculty/profile`,
  MARKS_SUBJECT: `${BASE_URL}/marks/subject`,
  UPDATE_MARKS: (markId: string) => `${BASE_URL}/marks/${markId}`,
  BULK_UPLOAD_MARKS: `${BASE_URL}/marks/bulk-upload`,
};

// Announcements Endpoints
export const ANNOUNCEMENT_ENDPOINTS = {
  STUDENT: `${BASE_URL}/announcements/student`,
  FACULTY: `${BASE_URL}/announcements/faculty`,
  CREATE: `${BASE_URL}/announcements`,
  UPDATE: (id: string) => `${BASE_URL}/announcements/${id}`,
  DELETE: (id: string) => `${BASE_URL}/announcements/${id}`,
  MARK_READ: (id: string) => `${BASE_URL}/announcements/${id}/read`,
};

// Feedback Endpoints
export const FEEDBACK_ENDPOINTS = {
  SUBMIT: `${BASE_URL}/feedback/submit`,
  FACULTY_LIST: `${BASE_URL}/feedback/faculty-list`,
  GET_FACULTY: `${BASE_URL}/feedback/faculty`,
  DELETE: (id: string) => `${BASE_URL}/feedback/${id}`,
};

// Study Materials Endpoints
export const STUDY_MATERIAL_ENDPOINTS = {
  SUBJECTS: `${BASE_URL}/study-materials/subjects`,
  STUDENT: `${BASE_URL}/study-materials/student`,
  BY_SUBJECT: (subject: string) => `${BASE_URL}/study-materials/subject/${subject}`,
  UPLOAD: `${BASE_URL}/study-materials/upload`,
  UPDATE: (id: string) => `${BASE_URL}/study-materials/${id}`,
  DELETE: (id: string) => `${BASE_URL}/study-materials/${id}`,
  VIEW: (id: string) => `${BASE_URL}/study-materials/${id}/view`,
  DOWNLOAD: (id: string) => `${BASE_URL}/study-materials/${id}/download`,
};