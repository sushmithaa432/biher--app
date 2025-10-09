import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LineChart } from "react-native-chart-kit";

// Modular components
import Sidebar from "../Sidebar";
import Goals from "./goals";
import StudyMaterials from "./studyMaterials";
import Feedback from "./feedback";
import Backlogs from "./backlogs";

const screenWidth = Dimensions.get("window").width;
const sidebarWidth = 250;

type SidebarOption =
  | "Home"
  | "Semester"
  | "Credits"
  | "Overall"
  | "Backlogs"
  | "Announcements"
  | "TimeTable"
  | "StudyMaterials"
  | "Goals"
  | "Feedback";

// Dummy data
const studentInfo = { name: "Jane Doe", rollNo: "BT2025101", department: "IT" };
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
  const obtainedCredits = subjects.reduce((sum, s) => sum + (s.semMarks >= 50 ? s.credits : 0), 0);
  const backlogs = subjects.filter(s => s.backlog).map(s => s.name);
  const cgpa = subjects.reduce((sum, s) => sum + s.semMarks / 20, 0) / subjects.length;
  return { sem: `Semester ${semIdx + 1}`, subjects, totalCredits, obtainedCredits, backlogs, cgpa };
});

export default function StudentDashboard() {
  const router = useRouter();

  const [sidebarOption, setSidebarOption] = useState<SidebarOption>("Home");
  const [selectedSem, setSelectedSem] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-sidebarWidth)).current;

  const overallCGPA = semesters.map(s => s.cgpa);
  const allBacklogs = semesters
    .map(s => ({ sem: s.sem, subjects: s.subjects.filter(sub => sub.backlog) }))
    .filter(s => s.subjects.length > 0);

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, { toValue: -sidebarWidth, duration: 300, useNativeDriver: true }).start(() => setIsSidebarOpen(false));
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      router.replace("/");
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={{ fontSize: 22, color: "#fff" }}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bharath Institute of Higher Education and Research</Text>
      </View>

      {/* Sidebar overlay */}
      {isSidebarOpen && <TouchableWithoutFeedback onPress={closeSidebar}><View style={styles.overlay} /></TouchableWithoutFeedback>}

      {/* Sidebar */}
      <Sidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        semesters={semesters}
        selectedSem={selectedSem}
        setSelectedSem={setSelectedSem}
        handleLogout={handleLogout}
        closeSidebar={closeSidebar}
      />

      {/* Main content */}
      <ScrollView style={styles.mainContent}>
        {sidebarOption === "Home" && <Text style={styles.dashboardTitle}>🏠 Welcome, {studentInfo.name}</Text>}

        {sidebarOption === "Semester" && selectedSem !== null && (
          <>
            <Text style={styles.dashboardTitle}>{semesters[selectedSem].sem}</Text>
            {semesters[selectedSem].subjects.map((subj, idx) => (
              <View key={idx} style={styles.subjectCard}>
                <Text style={{ fontWeight: "bold" }}>{subj.name}</Text>
                <Text>CA1: {subj.ca1}, CA2: {subj.ca2}, CA3: {subj.ca3}, Assignment: {subj.assignment}</Text>
                <Text>Internal: {subj.internal}, Marks: {subj.semMarks}, Grade: {subj.grade}</Text>
              </View>
            ))}
          </>
        )}

        {sidebarOption === "Credits" && semesters.map((s, idx) => (
          <View key={idx} style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>{s.sem}</Text>
            {s.subjects.map((subj, i) => (
              <Text key={i} style={{ marginLeft: 10 }}>{subj.name}: {subj.semMarks >= 50 ? subj.credits : 0} / {subj.credits} Credits</Text>
            ))}
            <Text style={{ fontWeight: "bold", marginLeft: 10 }}>Semester Obtained: {s.obtainedCredits}/{s.totalCredits}</Text>
          </View>
        ))}

        {sidebarOption === "Overall" && (
          <LineChart
            data={{ labels: semesters.map(s => s.sem), datasets: [{ data: overallCGPA }] }}
            width={screenWidth - 20}
            height={250}
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(0,123,255,${opacity})`,
            }}
            style={{ marginVertical: 8, borderRadius: 12 }}
          />
        )}

        {sidebarOption === "StudyMaterials" && <StudyMaterials />}
        {sidebarOption === "Goals" && <Goals />}
        {sidebarOption === "Feedback" && <Feedback facultyProfiles={[]} />}
        {sidebarOption === "Backlogs" && <Backlogs allBacklogs={allBacklogs} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },
  header: { flexDirection: "row", alignItems: "center", padding: 10, backgroundColor: "#007bff" },
  headerTitle: { color: "#fff", fontWeight: "bold", fontSize: 14, flex: 1, textAlign: "center" },
  menuBtn: { padding: 5 },
  mainContent: { flex: 1, padding: 10, marginTop: 50 },
  subjectCard: { padding: 8, backgroundColor: "#e8f0fe", borderRadius: 6, marginVertical: 4 },
  dashboardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.3)", zIndex: 5 },
});
