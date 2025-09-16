import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import StudentDashboard from "./studentDashboard";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, marginTop: StatusBar.currentHeight || 0 }}>
      <StudentDashboard />
    </SafeAreaView>
  );
}
