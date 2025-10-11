import React, { useState, useRef, Animated } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import Sidebar from "../../components/Sidebar";

// Import your dashboard pages
import Home from "./home";
import Credits from "./credits";
import Overall from "./overallPerformance";
import Backlogs from "./backlogs";
import Announcements from "./announcement";
import StudyMaterials from "./studyMaterials";
import Goals from "./goals";
import Feedback from "./feedback";

const semesters = [
  { sem: "Sem 1" },
  { sem: "Sem 2" },
  { sem: "Sem 3" },
];

const StudentDashboard = () => {
  const [sidebarOption, setSidebarOption] = useState("Home");
  const [selectedSem, setSelectedSem] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: isSidebarOpen ? -250 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const renderContent = () => {
    switch (sidebarOption) {
      case "Home": return <Home />;
      case "Credits": return <Credits />;
      case "Overall": return <Overall />;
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
