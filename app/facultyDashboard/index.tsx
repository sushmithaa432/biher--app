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
import Sidebar from "../facultyDashboard/sidebar"; // ✅ Sidebar import is correct

// 🧑‍🏫 Dummy faculty data
const facultyInfo = { name: "Dr. Smith", department: "IT" };

// 🎯 Sidebar options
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

  // 👉 Open Sidebar
  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // 👉 Close Sidebar
  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -250,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  // 🚪 Logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      router.replace("/login");
    } catch (e) {
      console.log("Logout error:", e);
    }
  };

  // 📋 Render content based on selected option
  const renderContent = () => {
    switch (sidebarOption) {
      case "Home":
        return (
          <Text style={styles.contentText}>
            🏠 Welcome, {facultyInfo.name}
          </Text>
        );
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
      {/* 🔷 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Faculty Dashboard</Text>
      </View>

      {/* 🧭 Sidebar */}
      <Sidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        semesters={[]} // Not needed for faculty
        selectedSem={null}
        setSelectedSem={() => {}}
        handleLogout={handleLogout}
        closeSidebar={closeSidebar}
      />

      {/* 🕶 Overlay */}
      {isSidebarOpen && (
        <TouchableOpacity style={styles.overlay} onPress={closeSidebar} />
      )}

      {/* 📄 Main Content */}
      <ScrollView style={styles.mainContent}>{renderContent()}</ScrollView>
    </View>
  );
}

// 💅 Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#007bff",
    elevation: 4,
  },
  menuBtn: { paddingHorizontal: 15 },
  menuIcon: { fontSize: 22, color: "#fff" },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    flex: 1,
    textAlign: "center",
    marginRight: 30,
  },

  mainContent: { flex: 1, padding: 20 },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 5,
  },
  contentText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
});
