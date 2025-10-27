import AsyncStorage from "@react-native-async-storage/async-storage";
import LottieView from "lottie-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, StyleSheet, Text, View } from "react-native";
import useApi from "../../scripts/UseApi";

const { width: screenWidth } = Dimensions.get("screen");

const Home: React.FC = () => {
  const { getStudentDashboard, getAllMarks, loading, error } = useApi();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [marksData, setMarksData] = useState<any>(null);
  const [studentProfile, setStudentProfile] = useState<any>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Get student profile from storage
      const profileStr = await AsyncStorage.getItem("userProfile");
      if (profileStr) {
        const profile = JSON.parse(profileStr);
        setStudentProfile(profile);
      }

      // Fetch dashboard data
      const { data: dashData, error: dashError } = await getStudentDashboard();
      if (dashData) {
        setDashboardData(dashData);
      }

      // Fetch marks
      const { data: marksData, error: marksError } = await getAllMarks();
      if (marksData) {
        setMarksData(marksData);
      }
    } catch (err) {
      console.error("Error fetching dashboard:", err);
    }
  };

  let lottieSource;
  try {
    lottieSource = require("../../assets/Books stack.json");
  } catch (e) {
    lottieSource = null;
  }

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading dashboard...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText}>Please check your connection</Text>
      </View>
    );
  }

  const name = studentProfile?.name || "Student";
  const rollNo = studentProfile?.rollNo || "N/A";
  const department = studentProfile?.department || "N/A";
  const cgpa = dashboardData?.cgpa?.toFixed(2) || "0.00";
  const totalCredits = dashboardData?.totalCredits || 0;
  const obtainedCredits = dashboardData?.obtainedCredits || 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.section}>
        <Text style={styles.title}>Welcome, {name}!</Text>
        <Text style={styles.subtitle}>
          Roll No: {rollNo} | Dept: {department}
        </Text>
      </View>

      {/* Academic Info */}
      <View style={styles.section}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>CGPA</Text>
          <Text style={styles.infoValue}>{cgpa}</Text>
        </View>
        <View style={[styles.infoCard, styles.infoCardMargin]}>
          <Text style={styles.infoLabel}>Credits</Text>
          <Text style={styles.infoValue}>{obtainedCredits}/{totalCredits}</Text>
        </View>
      </View>

      {/* Animation */}
      <View style={[styles.section, { flex: 1, justifyContent: "center" }]}>
        {lottieSource ? (
          <LottieView source={lottieSource} autoPlay loop style={styles.lottie} />
        ) : (
          <View style={styles.animationPlaceholder}>
            <Text style={{ color: "#555" }}>📚 Learning Resources</Text>
          </View>
        )}
      </View>

      {/* Motivation */}
      <View style={styles.section}>
        <Text style={styles.motivation}>
          "Keep pushing your limits – small efforts every day lead to success!"
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: screenWidth,
    backgroundColor: "#f0f2f5",
    padding: 10,
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  section: { width: "70%", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 14, color: "#555", textAlign: "center", marginTop: 2 },
  infoCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  infoCardMargin: {
    marginTop: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
    marginTop: 4,
  },
  lottie: { width: "60%", height: 120 },
  animationPlaceholder: {
    width: "80%",
    height: 100,
    backgroundColor: "#e8f5ff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  motivation: { fontSize: 14, fontStyle: "italic", color: "#007bff", textAlign: "center" },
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

export default Home;
