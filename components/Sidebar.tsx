import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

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

interface SidebarProps {
  sidebarOption: SidebarOption;
  setSidebarOption: (opt: SidebarOption) => void;
  isSidebarOpen: boolean;
  slideAnim: Animated.Value;
  semesters: { sem: string }[];
  selectedSem: number | null;
  setSelectedSem: (idx: number) => void;
  handleLogout: () => void;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  sidebarOption,
  setSidebarOption,
  slideAnim,
  semesters,
  selectedSem,
  setSelectedSem,
  handleLogout,
  closeSidebar,
}) => {
  const [expanded, setExpanded] = useState(false);
  const submenuHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(submenuHeight, {
      toValue: expanded ? semesters.length * 40 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [expanded, semesters.length]);

  const handleOptionPress = (opt: SidebarOption) => {
    setSidebarOption(opt);
    closeSidebar(); // only close sidebar, no router.push
  };

  const handleSemesterPress = (index: number) => {
    setSelectedSem(index);
    setSidebarOption("Semester");
    closeSidebar();
  };

  const sidebarBg = "#0758afff";
  const textColor = "#fff";
  const activeColor = "#000";

  return (
    <Animated.View
      style={[
        styles.sidebar,
        { transform: [{ translateX: slideAnim }], backgroundColor: sidebarBg },
      ]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={require("../assets/clg_logo.jpg")}
          style={styles.logo}
        />

        {/* Home */}
        <TouchableOpacity
          style={styles.sidebarBtn}
          onPress={() => handleOptionPress("Home")}
        >
          <Ionicons
            name="home-outline"
            size={18}
            color={sidebarOption === "Home" ? activeColor : textColor}
            style={styles.icon}
          />
          <Text
            style={[
              styles.sidebarBtnText,
              {
                color: sidebarOption === "Home" ? activeColor : textColor,
                fontWeight: sidebarOption === "Home" ? "bold" : "normal",
              },
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        {/* Semester Dropdown */}
        <TouchableOpacity
          style={styles.sidebarBtn}
          onPress={() => setExpanded(!expanded)}
        >
          <Ionicons
            name="book-outline"
            size={18}
            color={textColor}
            style={styles.icon}
          />
          <Text style={[styles.sidebarBtnText, { color: textColor }]}>
            Semester {expanded ? "▼" : "▶"}
          </Text>
        </TouchableOpacity>

        <Animated.View style={{ height: submenuHeight, overflow: "hidden" }}>
          {semesters.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={{ marginLeft: 20, height: 40, justifyContent: "center" }}
              onPress={() => handleSemesterPress(i)}
            >
              <Text style={[styles.semTitle, { color: textColor }]}>
                {s.sem}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Other Options */}
        {(
          [
            "Credits",
            "Overall",
            "Backlogs",
            "Announcements",
            "TimeTable",
            "StudyMaterials",
            "Goals",
            "Feedback",
          ] as SidebarOption[]
        ).map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.sidebarBtn}
            onPress={() => handleOptionPress(opt)}
          >
            <Ionicons
              name={
                opt === "Credits"
                  ? "list-outline"
                  : opt === "Overall"
                  ? "bar-chart-outline"
                  : opt === "Backlogs"
                  ? "alert-circle-outline"
                  : opt === "Announcements"
                  ? "megaphone-outline"
                  : opt === "TimeTable"
                  ? "calendar-outline"
                  : opt === "StudyMaterials"
                  ? "document-text-outline"
                  : opt === "Goals"
                  ? "flag-outline"
                  : "chatbox-ellipses-outline"
              }
              size={18}
              color={sidebarOption === opt ? activeColor : textColor}
              style={styles.icon}
            />
            <Text
              style={[
                styles.sidebarBtnText,
                {
                  color: sidebarOption === opt ? activeColor : textColor,
                  fontWeight: sidebarOption === opt ? "bold" : "normal",
                },
              ]}
            >
              {opt === "StudyMaterials" ? "Study Materials" : opt}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: "#ff4d4d" }]}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={18}
            color="#fff"
            style={styles.icon}
          />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 250,
    zIndex: 10,
    elevation: 10,
    padding: 10,
  },
  logo: { width: 80, height: 80, alignSelf: "center", marginVertical: 10, borderRadius: 8 },
  sidebarBtn: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
  sidebarBtnText: { fontSize: 14 },
  semTitle: { fontSize: 14 },
  icon: { marginRight: 8 },
  logoutButton: { marginTop: 20, padding: 10, borderRadius: 6, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  logoutText: { color: "#fff", fontWeight: "bold" },
});

export default Sidebar;
