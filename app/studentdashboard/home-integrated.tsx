import LottieView from "lottie-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import APIService from "../../scripts/apiService";

interface StudentInfo {
  name: string;
  rollNo: string;
  department: string;
}

interface StudentStats {
  cgpa: string;
  totalSubjects: number;
  passedSubjects: number;
  failedSubjects: number;
  totalCredits: number;
  obtainedCredits: number;
}

const { width: screenWidth } = Dimensions.get("screen");

const Home: React.FC = () => {
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [stats, setStats] = useState<StudentStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let lottieSource;
  try {
    lottieSource = require("../../assets/Books stack.json");
  } catch (e) {
    lottieSource = null;
  }

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch dashboard data
      const dashboardResult = await APIService.getStudentDashboard();

      if (dashboardResult.success) {
        const { student, statistics } = dashboardResult.data;
        setStudentInfo({
          name: student.name,
          rollNo: student.rollNo,
          department: student.department,
        });
        setStats(statistics);
      } else {
        setError(dashboardResult.error || "Failed to fetch student data");
        Alert.alert("Error", dashboardResult.error || "Failed to load data");
      }
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching student data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={{ marginTop: 10 }}>Loading student data...</Text>
      </View>
    );
  }

  if (error && !studentInfo) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.section}>
        <Text style={styles.title}>Welcome, {studentInfo?.name || "Student"}!</Text>
        <Text style={styles.subtitle}>
          Roll No: {studentInfo?.rollNo || "N/A"} | Dept: {studentInfo?.department || "N/A"}
        </Text>
      </View>

      {/* Statistics */}
      {stats && (
        <View style={styles.section}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>CGPA</Text>
            <Text style={styles.statValue}>{stats.cgpa}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, styles.smallCard]}>
              <Text style={styles.statLabel}>Passed</Text>
              <Text style={styles.statValue}>{stats.passedSubjects}</Text>
            </View>
            <View style={[styles.statCard, styles.smallCard]}>
              <Text style={styles.statLabel}>Failed</Text>
              <Text style={[styles.statValue, { color: "#d32f2f" }]}>
                {stats.failedSubjects}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, styles.smallCard]}>
              <Text style={styles.statLabel}>Subjects</Text>
              <Text style={styles.statValue}>{stats.totalSubjects}</Text>
            </View>
            <View style={[styles.statCard, styles.smallCard]}>
              <Text style={styles.statLabel}>Credits</Text>
              <Text style={styles.statValue}>
                {stats.obtainedCredits}/{stats.totalCredits}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Animation */}
      <View style={[styles.section, { flex: 1, minHeight: 300 }]}>
        {lottieSource ? (
          <LottieView source={lottieSource} autoPlay loop style={styles.lottie} />
        ) : (
          <View style={styles.animationPlaceholder}>
            <Text style={{ color: "#555" }}>📚 Study Materials Ready</Text>
          </View>
        )}
      </View>

      {/* Motivation */}
      <View style={styles.section}>
        <Text style={styles.motivation}>
          &lqub;Keep pushing your limits – small efforts every day lead to success! 🚀&rqub;
        </Text>
      </View>

      {/* Refresh Button */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={fetchStudentData}
          disabled={loading}
        >
          <Text style={styles.refreshButtonText}>
            {loading ? "Refreshing..." : "Refresh Data"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: screenWidth,
    backgroundColor: "#f0f2f5",
    padding: 10,
  },
  section: {
    width: "90%",
    alignItems: "center",
    marginVertical: 12,
    alignSelf: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  statCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#007bff",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  smallCard: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 15,
  },
  statLabel: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007bff",
    marginTop: 8,
  },
  lottie: {
    width: "80%",
    height: 300,
    alignSelf: "center",
  },
  animationPlaceholder: {
    width: "100%",
    height: 200,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  motivation: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#007bff",
    textAlign: "center",
    backgroundColor: "#f0f8ff",
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#007bff",
  },
  errorText: {
    color: "#d32f2f",
    fontSize: 16,
    textAlign: "center",
  },
  refreshButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 10,
  },
  refreshButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default Home;
