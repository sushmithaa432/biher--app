import React, { useState, useRef } from "react";
import {
  View,
  ScrollView,
  Animated,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

import Sidebar from "../facultyDashboard/sidebar";
import Home from "./home";
import MarksScreen from "./Marks";
import Announcements from "./announcements";
import Feedback from "./feedback";
import StudyMaterials from "./studyMaterials";

type FacultySidebarOption =
  | "Home"
  | "Marks"
  | "studyMaterials"
  | "Announcements"
  | "Feedback";

export default function FacultyDashboard() {
  const router = useRouter();
  const [sidebarOption, setSidebarOption] =
    useState<FacultySidebarOption>("Home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // start hidden
  const slideAnim = useRef(new Animated.Value(-250)).current; // offscreen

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
      toValue: -250,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      router.replace("/login");
    } catch (e) {
      console.log("Logout error:", e);
    }
  };

  const renderContent = () => {
    switch (sidebarOption) {
      case "Home":
        return <Home />;
      case "Marks":
        return <MarksScreen />;
      case "Announcements":
        return <Announcements />;
      case "Feedback":
        return <Feedback />;
      case "studyMaterials":
        return <StudyMaterials />;
      default:
        return <Home />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <Sidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        handleLogout={handleLogout}
        closeSidebar={closeSidebar}
      />

      {/* Overlay */}
      {isSidebarOpen && (
        <TouchableOpacity style={styles.overlay} onPress={closeSidebar} />
      )}

      {/* Main content */}
      <ScrollView style={styles.mainContent}>
        {/* Menu button */}
        {!isSidebarOpen && (
          <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
            <Text style={{ fontSize: 22 }}>☰</Text>
          </TouchableOpacity>
        )}

        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },
  mainContent: { flex: 1, padding: 10 },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 5,
  },
  menuBtn: { padding: 10 },
});
