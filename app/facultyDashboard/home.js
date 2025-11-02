import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LottieView from "lottie-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import teacherAnimation from "../../assets/teacher.json";
import useApi from "../../scripts/UseApi";

export default function Home() {
  const { getFacultyDashboard, loading, error } = useApi();
  const [facultyData, setFacultyData] = useState(null);
  const [dashboardStats, setDashboardStats] = useState({
    overallPassPercentage: 0,
    overallAvgMarks: 0,
    totalStudents: 0,
    totalSubjects: 0,
  });

  useEffect(() => {
    fetchFacultyData();
  }, []);

  const fetchFacultyData = async () => {
    try {
      // Get faculty profile from storage
      const profileStr = await AsyncStorage.getItem("userProfile");
      if (profileStr) {
        const profile = JSON.parse(profileStr);
        setFacultyData(profile);
      }

      // Fetch dashboard data
      const { data, error: dashError } = await getFacultyDashboard();
      if (data) {
        setDashboardStats({
          overallPassPercentage: data.overallPassPercentage || 0,
          overallAvgMarks: data.overallAvgMarks || 0,
          totalStudents: data.totalStudents || 0,
          totalSubjects: data.totalSubjects || 0,
        });
      }
    } catch (err) {
      console.error("Error fetching faculty data:", err);
    }
  };

  if (loading) {
    return (
      <View style={[styles.centerContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading dashboard...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centerContainer]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText}>Please check your connection</Text>
      </View>
    );
  }

  const name = facultyData?.name || "Faculty";
  const role = facultyData?.designation || "Associate Professor";
  const department = facultyData?.department || "Department";
  const email = facultyData?.email || "N/A";
  const phone = facultyData?.phone || "N/A";
  const rating = facultyData?.rating || 0;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Image source={require("../../assets/faculty.png")} style={styles.profileImage} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.dept}>{department}</Text>

      <Text style={styles.contactText}>
        <Ionicons name="mail-outline" size={20} /> {email}
      </Text>
      <Text style={styles.contactText}>
        <Ionicons name="call-outline" size={20} /> {phone}
      </Text>

      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={28} color="#FFD700" />
        <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
      </View>

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{dashboardStats.totalSubjects}</Text>
          <Text style={styles.statLabel}>Subjects</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{dashboardStats.totalStudents}</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
      </View>

      <Text style={styles.passText}>
        Overall Pass Percentage: {dashboardStats.overallPassPercentage}%
      </Text>
      <Text style={styles.passText}>
        Overall Average Marks: {dashboardStats.overallAvgMarks}%
      </Text>

      <LottieView
        source={teacherAnimation}
        autoPlay
        loop
        style={{ width: 320, height: 320 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { 
    flexGrow: 1, 
    alignItems: "center", 
    paddingVertical: 40, 
    paddingHorizontal: 20, 
    backgroundColor: "#E8F4FF" 
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E8F4FF",
  },
  profileImage: { width: 180, height: 180, borderRadius: 90, marginBottom: 20 },
  name: { fontSize: 34, fontWeight: "bold", color: "#0056D6", textAlign: "center", marginBottom: 6 },
  role: { fontSize: 24, fontWeight: "600", color: "#333", marginBottom: 4, textAlign: "center" },
  dept: { fontSize: 22, color: "#555", marginBottom: 12, textAlign: "center" },
  contactText: { fontSize: 18, color: "#007bff", marginBottom: 6, textAlign: "center" },
  ratingContainer: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  ratingText: { fontSize: 24, fontWeight: "bold", marginLeft: 8, color: "#333" },
  statsContainer: {
    flexDirection: "row",
    marginVertical: 20,
    gap: 16,
  },
  statCard: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007AFF",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  passText: { fontSize: 22, fontWeight: "600", color: "#007bff", marginVertical: 8, textAlign: "center" },
  errorText: {
    fontSize: 16,
    color: "#d00",
    fontWeight: "600",
  },
  retryText: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
});
