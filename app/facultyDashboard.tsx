// facultyDashboard.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

export default function FacultyDashboard() {
  // Dummy student data
  const [students, setStudents] = useState([
    { id: "1", name: "Sushmitha", marks: "" },
    { id: "2", name: "Rahul", marks: "" },
    { id: "3", name: "Priya", marks: "" },
  ]);

  const handleMarksChange = (id: string, value: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, marks: value } : s))
    );
  };

  const handleSubmit = () => {
    console.log("Marks submitted:", students);
    alert("Marks saved successfully!");
    // Later → Send data to backend API here
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📘 Faculty Dashboard</Text>
      <Text style={styles.subHeading}>Enter marks for your students</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter marks"
              keyboardType="numeric"
              value={item.marks}
              onChangeText={(value) => handleMarksChange(item.id, value)}
            />
          </View>
        )}
      />

      <Button title="Submit Marks" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  subHeading: { fontSize: 16, marginBottom: 20, textAlign: "center", color: "#555" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  name: { fontSize: 16, flex: 1 },
  input: { borderWidth: 1, borderColor: "#aaa", padding: 8, width: 100, textAlign: "center" },
});