import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ScrollView,
  StyleSheet,
  Image, // <-- Import Image here
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type FacultySidebarOption =
  | "Home"
  | "Marks"
  | "studyMaterials"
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
  const textColor = "#fff";
  const activeColor = "#000";

  const handleOptionPress = (opt: FacultySidebarOption) => {
    setSidebarOption(opt);
    closeSidebar();
  };

  return (
    <Animated.View
      style={[
        styles.sidebar,
        { transform: [{ translateX: slideAnim }], backgroundColor: "#0758afff" },
      ]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={require("../../assets/clg_logo.jpg")} // <-- verify path
          style={styles.logo}
        />

        {(
          ["Home", "Marks", "studyMaterials", "Announcements", "Feedback"] as FacultySidebarOption[]
        ).map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.sidebarBtn}
            onPress={() => handleOptionPress(opt)}
          >
            <Ionicons
              name={
                opt === "Home"
                  ? "home-outline"
                  : opt === "Marks"
                  ? "book-outline"
                  : opt === "studyMaterials"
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

        {/* Logout Button */}
        <TouchableOpacity
          style={[
            styles.sidebarBtn,
            { marginTop: 20, backgroundColor: "#ff4d4d", padding: 10, borderRadius: 6 },
          ]}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={18}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Logout</Text>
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
    paddingHorizontal: 15,
    paddingTop: 50,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 0,
    marginTop: 0,
    paddingVertical: 0,
    paddingTop: 0,
    alignSelf: "center",
    borderRadius: 8, // optional
  },
  sidebarBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
    textAlign: "center",
  },
});

export default FacultySidebar;