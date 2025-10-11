import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type FacultySidebarOption =
  | "Home"
  | "Courses"
  | "Students"
  | "Announcements"
  | "Feedback";

interface Props {
  sidebarOption: FacultySidebarOption;
  setSidebarOption: (opt: FacultySidebarOption) => void;
  isSidebarOpen: boolean;
  slideAnim: Animated.Value;
  handleLogout: () => void;
  closeSidebar: () => void;
}

const FacultySidebar: React.FC<Props> = ({
  sidebarOption,
  setSidebarOption,
  slideAnim,
  handleLogout,
  closeSidebar,
}) => {
  const router = useRouter();
  const textColor = "#fff";
  const activeColor = "#000";

  const handleOptionPress = (opt: FacultySidebarOption) => {
    setSidebarOption(opt);
    closeSidebar();

    // Faculty-specific navigation
    switch (opt) {
      case "Home":
        router.push("/facultydashboard");
        break;
      case "Courses":
        router.push("/facultydashboard/courses");
        break;
      case "Students":
        router.push("/facultydashboard/students");
        break;
      case "Announcements":
        router.push("/facultydashboard/announcements");
        break;
      case "Feedback":
        router.push("/facultydashboard/feedback");
        break;
    }
  };

  return (
    <Animated.View
      style={[
        styles.sidebar,
        { transform: [{ translateX: slideAnim }], backgroundColor: "#0758afff" },
      ]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.sidebarTitle}>Faculty Menu</Text>

        {(["Home","Courses","Students","Announcements","Feedback"] as FacultySidebarOption[]).map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.sidebarBtn}
            onPress={() => handleOptionPress(opt)}
          >
            <Ionicons
              name={
                opt === "Home"
                  ? "home-outline"
                  : opt === "Courses"
                  ? "book-outline"
                  : opt === "Students"
                  ? "people-outline"
                  : opt === "Announcements"
                  ? "megaphone-outline"
                  : "chatbox-ellipses-outline"
              }
              size={18}
              color={sidebarOption === opt ? activeColor : textColor}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{
                color: sidebarOption === opt ? activeColor : textColor,
                fontWeight: sidebarOption === opt ? "bold" : "normal",
              }}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Logout */}
        <TouchableOpacity
          style={[styles.sidebarBtn, { marginTop: 20, backgroundColor: "#ff4d4d", padding: 10, borderRadius: 6 }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sidebar: { position: "absolute", top: 0, bottom: 0, left: 0, width: 250, zIndex: 10, elevation: 10, padding: 10 },
  sidebarBtn: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
  sidebarTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 12, textAlign: "center" },
});

export default FacultySidebar;
