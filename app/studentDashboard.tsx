// app/StudentDashboard.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const sidebarWidth = 150;
const screenWidth = Dimensions.get("window").width - sidebarWidth;

// Dummy SubjectCard
const SubjectCard = ({ subject }: any) => (
  <View style={styles.subjectCard}>
    <Text style={{ fontWeight: "bold" }}>{subject.name}</Text>
    <Text>CA1: {subject.ca1}, CA2: {subject.ca2}, CA3: {subject.ca3}</Text>
    <Text>Assignment: {subject.assignment}</Text>
    <Text>
      Internal: {subject.internal}, Marks: {subject.semMarks}, Grade:{" "}
      {subject.grade}
    </Text>
  </View>
);

type SidebarOption = "Semester" | "Overall" | "Backlogs" | "Credits";

export default function StudentDashboard() {
  const router = useRouter();

  const [sidebarOption, setSidebarOption] = useState<SidebarOption>("Semester");
  const [showSemesters, setShowSemesters] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const studentInfo = { name: "Jane Doe", rollNo: "BT2025101", department: "IT" };

  // Dummy semester & subject data
  const semesters = Array.from({ length: 8 }, (_, semIdx) => {
    const subjects = Array.from({ length: 5 }, (_, subjIdx) => {
      const ca1 = Math.floor(Math.random() * 21);
      const ca2 = Math.floor(Math.random() * 21);
      const ca3 = Math.floor(Math.random() * 21);
      const assignment = Math.floor(Math.random() * 11);
      const internal = ca1 + ca2 + ca3 + assignment;
      const semMarks = Math.floor(Math.random() * 101);
      const credits = 4;
      const grade =
        semMarks >= 90 ? "A+" :
        semMarks >= 80 ? "A" :
        semMarks >= 70 ? "B+" :
        semMarks >= 60 ? "B" :
        semMarks >= 50 ? "C" : "F";
      return { name: `Subject ${subjIdx + 1}`, ca1, ca2, ca3, assignment, internal, semMarks, credits, grade, backlog: semMarks < 50 };
    });

    const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
    const obtainedCredits = subjects.reduce(
      (sum, s) => sum + (s.semMarks >= 50 ? s.credits : 0),
      0
    );
    const backlogs = subjects.filter((s) => s.backlog).map((s) => s.name);
    const cgpa = subjects.reduce((sum, s) => sum + s.semMarks / 20, 0) / subjects.length;

    return { sem: `Semester ${semIdx + 1}`, subjects, totalCredits, obtainedCredits, backlogs, cgpa };
  });

  const overallCGPA = semesters.map((s) => s.cgpa);
  const totalCredits = semesters.reduce((sum, s) => sum + s.totalCredits, 0);
  const obtainedCredits = semesters.reduce((sum, s) => sum + s.obtainedCredits, 0);

  const allBacklogs = semesters
    .map((s) => ({ sem: s.sem, subjects: s.subjects.filter((sub) => sub.backlog) }))
    .filter((s) => s.subjects.length > 0);

  // Logout function
  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      Alert.alert("Success", "Logged out successfully");
      router.replace("/"); // Navigate to login page
    } catch (e) {
      console.log("Logout error:", e);
      Alert.alert("Error", "Failed to logout");
    }
  };

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <Text style={styles.sidebarTitle}>{studentInfo.name}</Text>
        <Text>Roll No: {studentInfo.rollNo}</Text>
        <Text>Dept: {studentInfo.department}</Text>

        {/* Sidebar Options */}
        <TouchableOpacity
          onPress={() => {
            if (sidebarOption === "Semester") {
              setShowSemesters(!showSemesters);
              if (showSemesters) setSelectedSemester(null);
            } else {
              setSidebarOption("Semester");
              setShowSemesters(true);
            }
          }}
          style={styles.sidebarBtn}
        >
          <Text
            style={
              sidebarOption === "Semester"
                ? styles.sidebarBtnActiveText
                : styles.sidebarBtnText
            }
          >
            Semester
          </Text>
        </TouchableOpacity>

        {sidebarOption === "Semester" &&
          showSemesters &&
          semesters.map((s, i) => (
            <TouchableOpacity key={i} onPress={() => setSelectedSemester(i)}>
              <Text style={styles.semTitle}>{s.sem}</Text>
            </TouchableOpacity>
          ))}

        <TouchableOpacity
          onPress={() => {
            setSidebarOption("Credits");
            setShowSemesters(false);
            setSelectedSemester(null);
          }}
          style={styles.sidebarBtn}
        >
          <Text
            style={
              sidebarOption === "Credits"
                ? styles.sidebarBtnActiveText
                : styles.sidebarBtnText
            }
          >
            Credits
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setSidebarOption("Overall");
            setShowSemesters(false);
            setSelectedSemester(null);
          }}
          style={styles.sidebarBtn}
        >
          <Text
            style={
              sidebarOption === "Overall"
                ? styles.sidebarBtnActiveText
                : styles.sidebarBtnText
            }
          >
            Overall Performance
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setSidebarOption("Backlogs");
            setShowSemesters(false);
            setSelectedSemester(null);
          }}
          style={styles.sidebarBtn}
        >
          <Text
            style={
              sidebarOption === "Backlogs"
                ? styles.sidebarBtnActiveText
                : styles.sidebarBtnText
            }
          >
            Backlogs
          </Text>
        </TouchableOpacity>

        {/* Logout at bottom */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>
        {/* Semester View */}
        {sidebarOption === "Semester" && selectedSemester !== null && (
          <View>
            <Text style={styles.chartTitle}>{semesters[selectedSemester].sem}</Text>
            {semesters[selectedSemester].subjects.map((subj, idx) => (
              <SubjectCard key={idx} subject={subj} />
            ))}
            <Text>Total Credits: {semesters[selectedSemester].totalCredits}</Text>
            <Text>Obtained Credits: {semesters[selectedSemester].obtainedCredits}</Text>
          </View>
        )}

        {/* Credits View */}
        {sidebarOption === "Credits" && (
          <View>
            {semesters.map((s, idx) => (
              <View key={idx} style={{ marginBottom: 12 }}>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>{s.sem}</Text>
                {s.subjects.map((subj, i) => (
                  <Text key={i} style={{ marginLeft: 10 }}>
                    {subj.name}: {subj.semMarks >= 50 ? subj.credits : 0} / {subj.credits} Credits
                  </Text>
                ))}
                <Text style={{ fontWeight: "bold", marginLeft: 10 }}>
                  Semester Total Obtained Credits: {s.obtainedCredits} / {s.totalCredits}
                </Text>
              </View>
            ))}
            <Text style={{ fontWeight: "bold", textAlign: "center", fontSize: 16, marginTop: 10 }}>
              Overall Obtained Credits: {obtainedCredits} / {totalCredits}
            </Text>
          </View>
        )}

        {/* Overall Performance View */}
        {sidebarOption === "Overall" && (
          <View>
            <Text style={styles.chartTitle}>Overall CGPA (Semester-wise)</Text>
            <Text style={{ textAlign: "center", marginBottom: 5 }}>
              Total Credits / Credits Obtained: {obtainedCredits} / {totalCredits}
            </Text>
            <LineChart
              data={{
                labels: semesters.map((s) => s.sem),
                datasets: [{ data: overallCGPA }],
              }}
              width={screenWidth}
              height={250}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={{
                backgroundColor: "#fff",
                backgroundGradientFrom: "#fff",
                backgroundGradientTo: "#fff",
                decimalPlaces: 2,
                color: (opacity = 1) => `rgba(0,123,255,${opacity})`,
                labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
                style: { borderRadius: 12 },
                propsForDots: { r: "6", strokeWidth: "2", stroke: "#007bff" },
              }}
              style={{ marginVertical: 8, borderRadius: 12 }}
            />
          </View>
        )}

        {/* Backlogs View */}
        {sidebarOption === "Backlogs" && (
          <>
            {allBacklogs.length === 0 ? (
              <Text style={{ color: "green", fontWeight: "bold", fontSize: 16 }}>No Backlogs!</Text>
            ) : (
              allBacklogs.map((s, idx) => (
                <View key={idx} style={{ marginBottom: 10 }}>
                  <Text style={{ fontWeight: "bold", fontSize: 16 }}>{s.sem}</Text>
                  {s.subjects.map((subj, i) => (
                    <Text key={i} style={{ color: "red", marginLeft: 10 }}>
                      {subj.name} (Marks: {subj.semMarks}, Grade: {subj.grade})
                    </Text>
                  ))}
                </View>
              ))
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#f0f2f5" },
  sidebar: { width: sidebarWidth, backgroundColor: "#fff", padding: 10, borderRightWidth: 1, borderColor: "#ccc" },
  sidebarTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  sidebarBtn: { paddingVertical: 8, marginTop: 10 },
  sidebarBtnText: { fontSize: 14, color: "#333" },
  sidebarBtnActiveText: { fontSize: 14, color: "#007bff", fontWeight: "bold" },
  semTitle: { fontSize: 14, fontWeight: "bold", marginLeft: 5, paddingVertical: 4 },
  mainContent: { flex: 1, padding: 10 },
  chartTitle: { fontSize: 16, fontWeight: "bold", textAlign: "center", marginBottom: 5 },
  subjectCard: { marginLeft: 10, padding: 5, backgroundColor: "#e8f0fe", borderRadius: 6, marginVertical: 2 },
  logoutButton: { marginTop: "auto", paddingVertical: 12, backgroundColor: "#ff4d4d", borderRadius: 6, alignItems: "center", marginHorizontal: 5 },
  logoutText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
