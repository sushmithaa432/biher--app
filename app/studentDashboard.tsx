// app/studentDashboard.tsx
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const subjects = [
  { id: "1", name: "Digital Image Processing", faculty: "Dr. A. Kumaravel", marks: 80, grade: "A" },
  { id: "2", name: "Machine Learning", faculty: "Dr. P. Vasuki", marks: 45, grade: "P" },
  { id: "3", name: "Blockchain Technology", faculty: "Dr. R. Yogeshrajkumar", marks: 72, grade: "B" },
  { id: "4", name: "Road Safety", faculty: "Dr. M. Hemapriya", marks: 65, grade: "C" },
];

export default function StudentDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Dashboard</Text>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.subject}>{item.name}</Text>
            <Text style={styles.faculty}>Faculty: {item.faculty}</Text>
            <Text style={styles.details}>Marks: {item.marks} | Grade: {item.grade}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f6fa", padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20, textAlign: "center", color: "#2c3e50" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  subject: { fontSize: 18, fontWeight: "600", color: "#34495e" },
  faculty: { fontSize: 14, color: "#7f8c8d", marginTop: 5 },
  details: { fontSize: 14, marginTop: 8, color: "#2c3e50" },
});