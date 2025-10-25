import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import Sidebar from "../facultyDashboard/sidebar";

// Import screens
import Home from "./home";
import Courses from "./studyMaterials";
import Announcements from "./announcements";
import Feedback from "./feedback";
import MarksScreen from "./Marks";

export default function FacultyDashboard() {
  const router = useRouter();
  const [sidebarOption, setSidebarOption] = useState("Home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;

  // Open sidebar
  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Close sidebar
  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -250,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  // Logout
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              router.replace("/");
            } catch (e) {
              console.log("Logout error:", e);
              Alert.alert("Logout failed. Try again.");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  // Render content based on sidebar selection
  const renderContent = () => {
    switch (sidebarOption) {
      case "Home":
        return <Home />;
      case "Courses":
        return <Courses />;
      case "Announcements":
        return <Announcements />;
      case "Feedback":
        return <Feedback />;
      case "Marks":
        return <MarksScreen />;
      default:
        return (
          <Text style={styles.contentText}>No Content Available</Text>
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ABC College of Engineering</Text>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>{renderContent()}</ScrollView>

      {/* Sidebar */}
      <Animated.View
        style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
      >
        <Sidebar
          sidebarOption={sidebarOption}
          setSidebarOption={setSidebarOption}
          closeSidebar={closeSidebar}
        />
        <TouchableOpacity
          style={[styles.menuItem, styles.logoutBtn]}
          onPress={handleLogout}
        >
          <Text style={styles.menuText}>Logout</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Overlay */}
      {isSidebarOpen && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={closeSidebar}
          activeOpacity={1}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#007bff",
    zIndex: 15,
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginLeft: 12,
  },
  menuBtn: { padding: 5 },
  menuIcon: { fontSize: 24, color: "#fff" },

  // Sidebar
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 250,
    height: "100%",
    backgroundColor: "#1e293b",
    paddingTop: 50,
    paddingHorizontal: 10,
    zIndex: 20,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginVertical: 4,
  },
  logoutBtn: { backgroundColor: "#ef4444", marginTop: 20 },
  menuText: { color: "#fff", fontWeight: "600" },

  // Overlay
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },

  // Content
  mainContent: { flex: 1, padding: 12, marginTop: 50 },
  contentText: {
    fontSize: 18,
    fontWeight: "bold",
    padding: 20,
    textAlign: "center",
  },
});
