import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useState } from "react";
import { ANNOUNCEMENT_ENDPOINTS, AUTH_ENDPOINTS, FACULTY_ENDPOINTS, FEEDBACK_ENDPOINTS, STUDENT_ENDPOINTS, STUDY_MATERIAL_ENDPOINTS } from "../constants/Api";

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
    userType: "student" | "faculty";
    profile: any;
  };
}

const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get stored token from AsyncStorage
  const getAuthToken = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem("authToken");
      return token;
    } catch (err) {
      console.error("Error retrieving token:", err);
      return null;
    }
  }, []);

  // Generic fetch function with token management
  const apiCall = useCallback(
    async <T,>(
      url: string,
      method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
      body?: any,
      requiresAuth: boolean = true
    ): Promise<{ data: T | null; error: string | null }> => {
      try {
        setLoading(true);
        setError(null);

        const headers: HeadersInit = {
          "Content-Type": "application/json",
        };

        // Add authorization token if required
        if (requiresAuth) {
          const token = await getAuthToken();
          if (!token) {
            const errorMsg = "No authentication token found";
            setError(errorMsg);
            return { data: null, error: errorMsg };
          }
          headers["Authorization"] = `Bearer ${token}`;
        }

        const options: RequestInit = {
          method,
          headers,
        };

        if (body && (method === "POST" || method === "PUT")) {
          options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);

        // Handle unauthorized (token expired)
        if (response.status === 401) {
          await AsyncStorage.removeItem("authToken");
          await AsyncStorage.removeItem("userType");
          const errorMsg = "Session expired. Please login again.";
          setError(errorMsg);
          return { data: null, error: errorMsg };
        }

        if (!response.ok) {
          const errorData = await response.json();
          const errorMsg = errorData.error || `API Error: ${response.status}`;
          setError(errorMsg);
          return { data: null, error: errorMsg };
        }

        const responseData = await response.json();
        setLoading(false);
        return { data: responseData.data || responseData, error: null };
      } catch (err: any) {
        const errorMsg = err.message || "An error occurred";
        setError(errorMsg);
        setLoading(false);
        return { data: null, error: errorMsg };
      }
    },
    [getAuthToken]
  );

  // ===== AUTHENTICATION ENDPOINTS =====
  const login = useCallback(
    async (username: string, password: string) => {
      const response = await apiCall<AuthResponse>(
        AUTH_ENDPOINTS.LOGIN,
        "POST",
        { username, password },
        false
      );

      if (response.data) {
        // Store token and user info
        await AsyncStorage.setItem("authToken", response.data.token);
        await AsyncStorage.setItem("userType", response.data.user.userType);
        await AsyncStorage.setItem("userId", response.data.user.id);
        await AsyncStorage.setItem("userProfile", JSON.stringify(response.data.user.profile));
      }

      return response;
    },
    [apiCall]
  );

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.removeItem("authToken");
      await AsyncStorage.removeItem("userType");
      await AsyncStorage.removeItem("userId");
      await AsyncStorage.removeItem("userProfile");
      return { data: true, error: null };
    } catch (err: any) {
      return { data: null, error: err.message };
    }
  }, []);

  // ===== STUDENT ENDPOINTS =====
  const getStudentDashboard = useCallback(
    async () => apiCall(STUDENT_ENDPOINTS.DASHBOARD, "GET"),
    [apiCall]
  );

  const getStudentProfile = useCallback(
    async () => apiCall(STUDENT_ENDPOINTS.PROFILE, "GET"),
    [apiCall]
  );

  const updateStudentProfile = useCallback(
    async (data: any) => apiCall(STUDENT_ENDPOINTS.PROFILE, "PUT", data),
    [apiCall]
  );

  const getStudentBacklogs = useCallback(
    async () => apiCall(STUDENT_ENDPOINTS.BACKLOGS, "GET"),
    [apiCall]
  );

  const getSemesterDetails = useCallback(
    async (sem: number) => apiCall(STUDENT_ENDPOINTS.SEMESTER(sem), "GET"),
    [apiCall]
  );

  const getAllMarks = useCallback(
    async () => apiCall(STUDENT_ENDPOINTS.MARKS, "GET"),
    [apiCall]
  );

  const getSemesterMarks = useCallback(
    async (sem: number) => apiCall(STUDENT_ENDPOINTS.SEMESTER_MARKS(sem), "GET"),
    [apiCall]
  );

  const getMarksStats = useCallback(
    async () => apiCall(STUDENT_ENDPOINTS.STATS, "GET"),
    [apiCall]
  );

  // ===== FACULTY ENDPOINTS =====
  const getFacultyDashboard = useCallback(
    async () => apiCall(FACULTY_ENDPOINTS.DASHBOARD, "GET"),
    [apiCall]
  );

  const getFacultyProfile = useCallback(
    async () => apiCall(FACULTY_ENDPOINTS.PROFILE, "GET"),
    [apiCall]
  );

  const updateFacultyProfile = useCallback(
    async (data: any) => apiCall(FACULTY_ENDPOINTS.PROFILE, "PUT", data),
    [apiCall]
  );

  const getMarksForSubject = useCallback(
    async (filters?: any) => 
      apiCall(FACULTY_ENDPOINTS.MARKS_SUBJECT, "GET", filters),
    [apiCall]
  );

  const updateMarks = useCallback(
    async (markId: string, data: any) =>
      apiCall(FACULTY_ENDPOINTS.UPDATE_MARKS(markId), "PUT", data),
    [apiCall]
  );

  const bulkUploadMarks = useCallback(
    async (data: any) => apiCall(FACULTY_ENDPOINTS.BULK_UPLOAD_MARKS, "POST", data),
    [apiCall]
  );

  // ===== ANNOUNCEMENT ENDPOINTS =====
  const getStudentAnnouncements = useCallback(
    async () => apiCall(ANNOUNCEMENT_ENDPOINTS.STUDENT, "GET"),
    [apiCall]
  );

  const getFacultyAnnouncements = useCallback(
    async () => apiCall(ANNOUNCEMENT_ENDPOINTS.FACULTY, "GET"),
    [apiCall]
  );

  const createAnnouncement = useCallback(
    async (data: any) => apiCall(ANNOUNCEMENT_ENDPOINTS.CREATE, "POST", data),
    [apiCall]
  );

  const updateAnnouncement = useCallback(
    async (id: string, data: any) =>
      apiCall(ANNOUNCEMENT_ENDPOINTS.UPDATE(id), "PUT", data),
    [apiCall]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => apiCall(ANNOUNCEMENT_ENDPOINTS.DELETE(id), "DELETE"),
    [apiCall]
  );

  const markAnnouncementAsRead = useCallback(
    async (id: string) => apiCall(ANNOUNCEMENT_ENDPOINTS.MARK_READ(id), "PUT"),
    [apiCall]
  );

  // ===== FEEDBACK ENDPOINTS =====
  const submitFeedback = useCallback(
    async (data: any) => apiCall(FEEDBACK_ENDPOINTS.SUBMIT, "POST", data),
    [apiCall]
  );

  const getFacultyList = useCallback(
    async () => apiCall(FEEDBACK_ENDPOINTS.FACULTY_LIST, "GET"),
    [apiCall]
  );

  const getFacultyFeedback = useCallback(
    async () => apiCall(FEEDBACK_ENDPOINTS.GET_FACULTY, "GET"),
    [apiCall]
  );

  const deleteFeedback = useCallback(
    async (id: string) => apiCall(FEEDBACK_ENDPOINTS.DELETE(id), "DELETE"),
    [apiCall]
  );

  // ===== STUDY MATERIALS ENDPOINTS =====
  const getStudyMaterials = useCallback(
    async () => apiCall(STUDY_MATERIAL_ENDPOINTS.STUDENT, "GET"),
    [apiCall]
  );

  const getAllSubjects = useCallback(
    async () => apiCall(STUDY_MATERIAL_ENDPOINTS.SUBJECTS, "GET"),
    [apiCall]
  );

  const getMaterialsBySubject = useCallback(
    async (subject: string) =>
      apiCall(STUDY_MATERIAL_ENDPOINTS.BY_SUBJECT(subject), "GET"),
    [apiCall]
  );

  const uploadStudyMaterial = useCallback(
    async (data: any) => apiCall(STUDY_MATERIAL_ENDPOINTS.UPLOAD, "POST", data),
    [apiCall]
  );

  const updateStudyMaterial = useCallback(
    async (id: string, data: any) =>
      apiCall(STUDY_MATERIAL_ENDPOINTS.UPDATE(id), "PUT", data),
    [apiCall]
  );

  const deleteStudyMaterial = useCallback(
    async (id: string) => apiCall(STUDY_MATERIAL_ENDPOINTS.DELETE(id), "DELETE"),
    [apiCall]
  );

  const recordMaterialView = useCallback(
    async (id: string) => apiCall(STUDY_MATERIAL_ENDPOINTS.VIEW(id), "PUT"),
    [apiCall]
  );

  const recordMaterialDownload = useCallback(
    async (id: string) => apiCall(STUDY_MATERIAL_ENDPOINTS.DOWNLOAD(id), "PUT"),
    [apiCall]
  );

  return {
    // State
    loading,
    error,
    getAuthToken,

    // Auth
    login,
    logout,

    // Student
    getStudentDashboard,
    getStudentProfile,
    updateStudentProfile,
    getStudentBacklogs,
    getSemesterDetails,
    getAllMarks,
    getSemesterMarks,
    getMarksStats,

    // Faculty
    getFacultyDashboard,
    getFacultyProfile,
    updateFacultyProfile,
    getMarksForSubject,
    updateMarks,
    bulkUploadMarks,

    // Announcements
    getStudentAnnouncements,
    getFacultyAnnouncements,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    markAnnouncementAsRead,

    // Feedback
    submitFeedback,
    getFacultyList,
    getFacultyFeedback,
    deleteFeedback,

    // Study Materials
    getStudyMaterials,
    getAllSubjects,
    getMaterialsBySubject,
    uploadStudyMaterial,
    updateStudyMaterial,
    deleteStudyMaterial,
    recordMaterialView,
    recordMaterialDownload,
  };
};

export default useApi;
