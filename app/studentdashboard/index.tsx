import React, { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Animated } from "react-native";
import Sidebar from "../../components/Sidebar";


// Import your dashboard pages
import Announcements from "./announcements";
import Backlogs from "./backlogs";
import Credits from "./credits";
import Feedback from "./feedback";
import Goals from "./goals";
import Home from "./home";
import Overall from "./overallPerformance";
import StudyMaterials from "./studyMaterials";

const semesters = [
  { sem: "Sem 1", cgpa: 8.5 },
  { sem: "Sem 2", cgpa: 8.7 },
  { sem: "Sem 3", cgpa: 9.0 },
];

const StudentDashboard = () => {
  const [sidebarOption, setSidebarOption] = useState("Home");
  const [selectedSem, setSelectedSem] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;
  const mockStudentInfo = {
    name: "John Doe",
    rollNo: "12345",
    department: "Computer Science"
  };

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: isSidebarOpen ? -250 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    // Add logout logic here
  };

  const renderContent = () => {
    switch (sidebarOption) {
      case "Home": return <Home studentInfo={mockStudentInfo} />;
      case "Credits": return <Credits />;
      case "Overall": return <Overall semesters={semesters} />;
      case "Backlogs": return <Backlogs />;
      case "Announcements": return <Announcements />;
      case "StudyMaterials": return <StudyMaterials />;
      case "Goals": return <Goals />;
      case "Feedback": return <Feedback />;
      case "Semester": return <Text style={{ margin: 20 }}>Selected Semester: {selectedSem !== null ? semesters[selectedSem].sem : "-"}</Text>;
      default: return <Home />;
    }
  };

  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      <Sidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        semesters={semesters}
        selectedSem={selectedSem}
        setSelectedSem={setSelectedSem}
        handleLogout={handleLogout}
        closeSidebar={() => {
          Animated.timing(slideAnim, {
            toValue: -250,
            duration: 250,
            useNativeDriver: true,
          }).start();
          setIsSidebarOpen(false);
        }}
      />

      {/* Main content area */}
      <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
        {/* Toggle button */}
        <TouchableOpacity onPress={toggleSidebar} style={styles.menuBtn}>
          <Text style={{ fontSize: 20 }}>☰</Text>
        </TouchableOpacity>

        {renderContent()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  menuBtn: { padding: 10 },
});

export default StudentDashboard;
