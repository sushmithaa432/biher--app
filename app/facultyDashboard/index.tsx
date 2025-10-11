import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Sidebar from "../facultyDashboard/sidebar"; // we can reuse the Sidebar component

// Dummy faculty data
const facultyInfo = { name: "Dr. Smith", department: "IT" };

type SidebarOption =
  | "Home"
  | "Courses"
  | "Students"
  | "Announcements"
  | "Feedback";

export default function FacultyDashboard() {
  const router = useRouter();
  const [sidebarOption, setSidebarOption] = useState<SidebarOption>("Home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;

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
      router.replace("/login"); // go back to login screen
    } catch (e) {
      console.log("Logout error:", e);
    }
  };

  const renderContent = () => {
    switch (sidebarOption) {
      case "Home":
        return <Text style={styles.contentText}>🏠 Welcome, {facultyInfo.name}</Text>;
      case "Courses":
        return <Text style={styles.contentText}>📚 Your Courses List</Text>;
      case "Students":
        return <Text style={styles.contentText}>👨‍🎓 Student Details</Text>;
      case "Announcements":
        return <Text style={styles.contentText}>📢 Announcements</Text>;
      case "Feedback":
        return <Text style={styles.contentText}>💬 Feedback from Students</Text>;
      default:
        return <Text style={styles.contentText}>No Content Available</Text>;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={{ fontSize: 22, color: "#fff" }}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Faculty Dashboard</Text>
      </View>

      {/* Sidebar */}
      <Sidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        semesters={[]} // not needed for faculty
        selectedSem={null}
        setSelectedSem={() => {}}
        handleLogout={handleLogout}
        closeSidebar={closeSidebar}
      />

      {/* Overlay */}
      {isSidebarOpen && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={closeSidebar}
        />
      )}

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
  headerTitle: { color: "#fff", fontWeight: "bold", fontSize: 16, flex: 1, textAlign: "center" },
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
  contentText: { fontSize: 18, fontWeight: "bold", padding: 20, textAlign: "center" },
});
