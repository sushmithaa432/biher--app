import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

// Components
import Sidebar from "../../components/Sidebar";
import Announcements from "./announcements";
import Backlogs from "./backlogs";
import CreditsView from "./credits";
import Feedback from "./feedback";
import Goals from "./goals";
import Home from "./home";
import Overall from "./overallPerformance";
import SemesterView from "./semester";
import StudyMaterials from "./studyMaterials";

const sidebarWidth = 250;

type SidebarOption =
  | "Home"
  | "Semester"
  | "Credits"
  | "Overall"
  | "Backlogs"
  | "Announcements"
  | "StudyMaterials"
  | "Goals"
  | "Feedback";

// Dummy student data
const studentInfo = { name: "Lily", rollNo: "U16IT002", department: "IT" };

// Dummy semester data
const semesters = Array.from({ length: 8 }, (_, semIdx) => {
  const subjects = Array.from({ length: 5 }, (_, subjIdx) => {
    const ca1 = Math.floor(Math.random() * 21);
    const ca2 = Math.floor(Math.random() * 21);
    const ca3 = Math.floor(Math.random() * 21);
    const assignment = Math.floor(Math.random() * 11);
    const semMarks = Math.floor(Math.random() * 101);
    const credits = 4;
    const grade =
      semMarks >= 90
        ? "A+"
        : semMarks >= 80
        ? "A"
        : semMarks >= 70
        ? "B+"
        : semMarks >= 60
        ? "B"
        : semMarks >= 50
        ? "C"
        : "F";
    return {
      name: `Subject ${subjIdx + 1}`,
      ca1,
      ca2,
      ca3,
      assignment,
      semMarks,
      credits,
      grade,
      backlog: semMarks < 50,
    };
  });
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
  const obtainedCredits = subjects.reduce(
    (sum, s) => sum + (s.semMarks >= 50 ? s.credits : 0),
    0
  );
  const backlogs = subjects.filter((s) => s.backlog).map((s) => s.name);
  const cgpa = subjects.length
    ? subjects.reduce((sum, s) => sum + s.semMarks / 20, 0) / subjects.length
    : 0;
  return {
    sem: `Semester ${semIdx + 1}`,
    subjects,
    totalCredits,
    obtainedCredits,
    backlogs,
    cgpa,
  };
});

export default function StudentDashboard() {
  const router = useRouter();
  const [sidebarOption, setSidebarOption] = useState<SidebarOption>("Home");
  const [selectedSem, setSelectedSem] = useState<number | null>(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-sidebarWidth)).current;

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -sidebarWidth,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      router.replace("/");
    } catch (e) {
      console.log(e);
    }
  };

  // ✅ Route Control
  const renderContent = () => {
    switch (sidebarOption) {
      case "Home":
        return <Home studentInfo={studentInfo} semesters={semesters} />;
      case "Semester":
        return selectedSem !== null ? (
          <SemesterView semester={semesters[selectedSem]} />
        ) : (
          <Text>Select a Semester</Text>
        );
      case "Credits":
        return <CreditsView semesters={semesters} />;
      case "Overall":
        return <Overall semesters={semesters} />;
      case "Backlogs":
        return <Backlogs semesters={semesters} />;
      case "Announcements":
        return <Announcements />;
      case "StudyMaterials":
        return <StudyMaterials />;
      case "Goals":
        return <Goals semesters={semesters} />;
      case "Feedback":
        return (
          <Feedback
            facultyProfiles={[
              {
                id: 1,
                name: "Dr. Dhoomkedu",
                pic: require("../../assets/faculty1.jpeg"),
              },
              {
                id: 2,
                name: "Stonks",
                pic: require("../../assets/faculty2.jpeg"),
              },
              {
                id: 3,
                name: "Tasakaru",
                pic: require("../../assets/faculty3.png"),
              },
              {
                id: 4,
                name: "Hartham",
                pic: require("../../assets/faculty4.webp"),
              },
              {
                id: 5,
                name: "Koike",
                pic: require("../../assets/faculty5.jpeg"),
              },
            ]}
          />
        );
      default:
        return (
          <Text style={styles.placeholder}>No Content Available</Text>
        );
        case "StudyMaterials":
  return (
    <StudyMaterials
      onSubjectClick={(subjectName) => {
        router.push({
          pathname: "/studentdashboard/NoteViewer",
          params: { subject: subjectName },
        });
      }}
    />
  );

    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={{ fontSize: 22, color: "#fff" }}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Bharath Institute of Higher Education and Research
        </Text>
      </View>

      {/* Overlay */}
      {isSidebarOpen && (
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}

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

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>{renderContent()}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#007bff",
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    flex: 1,
    textAlign: "center",
  },
  menuBtn: { padding: 5 },
  mainContent: { flex: 1, padding: 10, marginTop: 50 },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 5,
  },
  placeholder: {
    fontSize: 18,
    padding: 20,
    textAlign: "center",
    color: "#333",
  },
});
