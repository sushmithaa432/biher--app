import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import LottieView from "lottie-react-native";

interface HomeProps {
  studentInfo: { name: string; rollNo: string; department: string };
  semesters?: any[];
}

const { width: screenWidth } = Dimensions.get("screen");

const Home: React.FC<HomeProps> = ({ studentInfo, semesters }) => {
  const currentSemester = semesters ? semesters[semesters.length - 1] : null;

  const totalCredits = currentSemester
    ? currentSemester.subjects.reduce((sum: number, s: any) => sum + s.credits, 0)
    : 0;

  const obtainedCredits = currentSemester
    ? currentSemester.subjects.reduce(
        (sum: number, s: any) => sum + (s.semMarks >= 50 ? s.credits : 0),
        0
      )
    : 0;

  const cgpa = semesters
    ? (semesters.reduce((sum, s) => sum + s.cgpa, 0) / semesters.length).toFixed(2)
    : "0.00";

  let lottieSource;
  try {
    lottieSource = require("../../assets/Books stack.json");
  } catch (e) {
    lottieSource = null;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.section}>
        <Text style={styles.title}>Welcome, {studentInfo.name}!</Text>
        <Text style={styles.subtitle}>
          Roll No: {studentInfo.rollNo} | Dept: {studentInfo.department}
        </Text>
      </View>

      {/* Semester Info */}
      {currentSemester && (
        <View style={styles.section}>
          <Text style={styles.semText}>Semester: {currentSemester.sem}</Text>
          <Text style={styles.semText}>
            Credits: {obtainedCredits}/{totalCredits}
          </Text>
          <Text style={styles.semText}>CGPA: {cgpa}</Text>
        </View>
      )}

      {/* Animation */}
      <View style={[styles.section, { flex: 1 }]}>
        {lottieSource ? (
          <LottieView source={lottieSource} autoPlay loop style={styles.lottie} />
        ) : (
          <View style={styles.animationPlaceholder}>
            <Text style={{ color: "#555" }}>[Animation]</Text>
          </View>
        )}
      </View>

      {/* Motivation */}
      <View style={styles.section}>
        <Text style={styles.motivation}>
          &ldquo;Keep pushing your limits – small efforts every day lead to success!&rdquo;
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
    justifyContent: "space-evenly", // evenly distribute sections
    alignItems: "center",
  },
  section: { width: "70%", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 14, color: "#555", textAlign: "center", marginTop: 2 },
  semText: { fontSize: 14, fontWeight: "500", marginVertical: 1, textAlign: "center" },
  lottie: { width: "40%", height: 100 },
  animationPlaceholder: {
    width: "50%",
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  motivation: { fontSize: 14, fontStyle: "italic", color: "#007bff", textAlign: "center" },
});

export default Home;
