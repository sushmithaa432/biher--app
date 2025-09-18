import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Sidebar() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem("userRole").then((r) => setRole(r));
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("userRole");
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      {role === "student" && (
        <>
          <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/studentDashboard")}>
            <Text>Student Dashboard</Text>
          </TouchableOpacity>
        </>
      )}
      {role === "faculty" && (
        <>
          <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/facultyDashboard")}>
            <Text>Faculty Dashboard</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/profile")}>
        <Text>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={{ color: "#fff" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: 200, padding: 20, backgroundColor: "#f5f5f5", flex: 1 },
  menuItem: { marginBottom: 20 },
  logoutButton: {
    marginTop: "auto",
    padding: 15,
    backgroundColor: "#ff4d4d",
    borderRadius: 8,
    alignItems: "center",
  },
});
