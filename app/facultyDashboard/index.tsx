import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Alert,
  TouchableWithoutFeedback, // 👈 added
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import FacultySidebar from "./sidebar";

// Import your screens
import Home from "./home";
import Marks from "./Marks";
import StudyMaterials from "./studyMaterials";
import Announcements from "./announcements";
import Feedback from "./feedback";

type FacultySidebarOption =
  | "Home"
  | "Marks"
  | "studyMaterials"
  | "Announcements"
  | "Feedback";

export default function FacultyDashboard() {
  const [sidebarOption, setSidebarOption] =
    useState<FacultySidebarOption>("Home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;
  const router = useRouter();

  const animationSpeed = 130;

  const toggleSidebar = () => {
    if (isSidebarOpen) {
      Animated.timing(slideAnim, {
        toValue: -250,
        duration: 100,
        useNativeDriver: true,
      }).start(() => setIsSidebarOpen(false));
    } else {
      setIsSidebarOpen(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -250,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  // ✅ Working logout function
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("facultyLoggedIn");
      Alert.alert("Logout", "You have been logged out successfully!");
      router.replace("/"); // go back to login page
    } catch (error) {
      console.error("Logout error:", error);
      Alert.alert("Error", "Failed to logout. Please try again.");
    }
  };

  const renderScreen = () => {
    switch (sidebarOption) {
      case "Home":
        return <Home />;
      case "Marks":
        return <Marks />;
      case "studyMaterials":
        return <StudyMaterials />;
      case "Announcements":
        return <Announcements />;
      case "Feedback":
        return <Feedback />;
      default:
        return <Home />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleSidebar}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bharath Institute of Higher Education and Research</Text>
      </View>

      {/* Sidebar */}
      <FacultySidebar
        sidebarOption={sidebarOption}
        setSidebarOption={setSidebarOption}
        isSidebarOpen={isSidebarOpen}
        slideAnim={slideAnim}
        handleLogout={handleLogout}
        closeSidebar={closeSidebar}
      />

      {/* Overlay when sidebar open 👇 */}
      {isSidebarOpen && (
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}

      {/* Main Content */}
      <ScrollView style={styles.contentContainer}>{renderScreen()}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#0758afff",
  },
  menuIcon: {
    fontSize: 26,
    color: "#fff",
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 1
  },
  contentContainer: {
    flex: 1,
    padding: 16,
  },
});
