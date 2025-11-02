import AsyncStorage from "@react-native-async-storage/async-storage";
import { ANNOUNCEMENT_ENDPOINTS, AUTH_ENDPOINTS, FACULTY_ENDPOINTS, FEEDBACK_ENDPOINTS, STUDENT_ENDPOINTS, STUDY_MATERIAL_ENDPOINTS } from "../constants/Api";

/**
 * API Service - Handles all backend API calls with authentication
 */

class APIService {
  private baseURL = "http://172.29.95.215:5000/api";

  /**
   * Get Authorization Headers
   */
  private async getHeaders() {
    const token = await AsyncStorage.getItem("authToken");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  /**
   * Generic Fetch Method
   */
  private async fetch(url: string, options: any = {}) {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(url, {
        ...options,
        headers: { ...headers, ...options.headers },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "API request failed");
      }

      return { success: true, data, status: response.status };
    } catch (error: any) {
      return { success: false, error: error.message, status: null };
    }
  }

  /**
   * AUTHENTICATION APIs
   */

  async login(username: string, password: string) {
    return this.fetch(AUTH_ENDPOINTS.LOGIN, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  }

  async register(userData: any) {
    return this.fetch(AUTH_ENDPOINTS.REGISTER, {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    return this.fetch(AUTH_ENDPOINTS.LOGOUT, { method: "POST" });
  }

  /**
   * STUDENT APIs
   */

  async getStudentDashboard() {
    return this.fetch(STUDENT_ENDPOINTS.DASHBOARD);
  }

  async getStudentProfile() {
    return this.fetch(STUDENT_ENDPOINTS.PROFILE);
  }

  async updateStudentProfile(profileData: any) {
    return this.fetch(STUDENT_ENDPOINTS.PROFILE, {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  }

  async getStudentBacklogs() {
    return this.fetch(STUDENT_ENDPOINTS.BACKLOGS);
  }
  
  async getSemesterInfo(semester: number) {
    return this.fetch(STUDENT_ENDPOINTS.SEMESTER(semester));
  }

  async getStudentMarks() {
    return this.fetch(STUDENT_ENDPOINTS.MARKS);
  }

  async getSemesterMarks(semester: number) {
    return this.fetch(STUDENT_ENDPOINTS.SEMESTER_MARKS(semester));
  }

  async getStudentStats() {
    return this.fetch(STUDENT_ENDPOINTS.STATS);
  }

  /**
   * FACULTY APIs
   */

  async getFacultyDashboard() {
    return this.fetch(FACULTY_ENDPOINTS.DASHBOARD);
  }

  async getFacultyProfile() {
    return this.fetch(FACULTY_ENDPOINTS.PROFILE);
  }

  async updateFacultyProfile(profileData: any) {
    return this.fetch(FACULTY_ENDPOINTS.PROFILE, {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  }

  async getMarksForSubject(subject: string, semester?: number) {
    let url = `${FACULTY_ENDPOINTS.MARKS_SUBJECT}?subject=${subject}`;
    if (semester) url += `&semester=${semester}`;
    return this.fetch(url);
  }

  async updateMarks(markId: string, markData: any) {
    return this.fetch(FACULTY_ENDPOINTS.UPDATE_MARKS(markId), {
      method: "PUT",
      body: JSON.stringify(markData),
    });
  }

  async bulkUploadMarks(subject: string, semester: number, marksData: any[]) {
    return this.fetch(FACULTY_ENDPOINTS.BULK_UPLOAD_MARKS, {
      method: "POST",
      body: JSON.stringify({ subject, semester, marksData }),
    });
  }

  /**
   * ANNOUNCEMENTS APIs
   */

  async getStudentAnnouncements() {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.STUDENT);
  }

  async getFacultyAnnouncements() {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.FACULTY);
  }

  async createAnnouncement(announcementData: any) {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.CREATE, {
      method: "POST",
      body: JSON.stringify(announcementData),
    });
  }

  async updateAnnouncement(id: string, announcementData: any) {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.UPDATE(id), {
      method: "PUT",
      body: JSON.stringify(announcementData),
    });
  }

  async deleteAnnouncement(id: string) {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.DELETE(id), { method: "DELETE" });
  }

  async markAnnouncementAsRead(id: string) {
    return this.fetch(ANNOUNCEMENT_ENDPOINTS.MARK_READ(id), { method: "PUT" });
  }

  /**
   * FEEDBACK APIs
   */

  async getFacultyList() {
    return this.fetch(FEEDBACK_ENDPOINTS.FACULTY_LIST);
  }

  async submitFeedback(feedbackData: any) {
    return this.fetch(FEEDBACK_ENDPOINTS.SUBMIT, {
      method: "POST",
      body: JSON.stringify(feedbackData),
    });
  }

  async getFacultyFeedback() {
    return this.fetch(FEEDBACK_ENDPOINTS.GET_FACULTY);
  }

  async deleteFeedback(id: string) {
    return this.fetch(FEEDBACK_ENDPOINTS.DELETE(id), { method: "DELETE" });
  }

  /**
   * STUDY MATERIALS APIs
   */

  async getSubjects() {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.SUBJECTS);
  }

  async getStudentMaterials(subject?: string, folder?: string) {
    let url = STUDY_MATERIAL_ENDPOINTS.STUDENT;
    if (subject) url += `?subject=${subject}`;
    if (folder) url += subject ? `&folder=${folder}` : `?folder=${folder}`;
    return this.fetch(url);
  }

  async getMaterialsBySubject(subject: string) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.BY_SUBJECT(subject));
  }

  async uploadMaterial(materialData: any) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.UPLOAD, {
      method: "POST",
      body: JSON.stringify(materialData),
    });
  }

  async updateMaterial(id: string, materialData: any) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.UPDATE(id), {
      method: "PUT",
      body: JSON.stringify(materialData),
    });
  }

  async deleteMaterial(id: string) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.DELETE(id), { method: "DELETE" });
  }

  async incrementViews(id: string) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.VIEW(id), { method: "PUT" });
  }

  async incrementDownloads(id: string) {
    return this.fetch(STUDY_MATERIAL_ENDPOINTS.DOWNLOAD(id), { method: "PUT" });
  }
}

export default new APIService();
