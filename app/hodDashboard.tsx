// app/hodDashboard.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";

const subjects = [
  { id: "1", subject: "Digital Image Processing", faculty: "Dr. A. Kumaravel" },
  { id: "2", subject: "Machine Learning", faculty: "Dr. P. Vasuki" },
  { id: "3", subject: "Blockchain Technology", faculty: "Dr. R. Yogeshrajkumar" },
  { id: "4", subject: "Road Safety", faculty: "Dr. M. Hemapriya" },
];

// 5 dummy students per subject
const generateStudents = (subjectId: string) =>
  Array.from({ length: 5 }, (_, i) => ({
    id: `${subjectId}-${i + 1}`,
    name: `Student ${i + 1}`,
    marks: "",
  }));

export default function HodDashboard() {
  const [allMarks, setAllMarks] = useState(
    subjects.reduce((acc, subj) => {
      acc[subj.id] = generateStudents(subj.id);
      return acc;
    }, {} as Record<string, { id: string; name: string; marks: string }[]>)
  );

  const handleSave = (subjectId: string, studentId: string, marks: string) => {
    setAllMarks((prev) => {
      const updated = prev[subjectId].map((s) =>
        s.id === studentId ? { ...s, marks } : s
      );
      return { ...prev, [subjectId]: updated };
    });
  };

  const handleSubmit = (subjectId: string) => {
    console.log("Saved Marks for", subjectId, allMarks[subjectId]);
    alert(`Marks Submitted for ${subjectId}`);
  };

  return (
    <FlatList
      data={subjects}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.subjectCard}>
          <Text style={styles.subjectTitle}>{item.subject}</Text>
          <Text style={styles.faculty}>Faculty: {item.faculty}</Text>

          {allMarks[item.id].map((student) => (
            <View key={student.id} style={styles.studentRow}>
              <Text style={styles.studentName}>{student.name}</Text>
              <TextInput
                style={styles.input}
                placeholder="Marks"
                keyboardType="numeric"
                value={student.marks}
                onChangeText={(text) =>
                  handleSave(item.id, student.id, text)
                }
              />
            </View>
          ))}

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleSubmit(item.id)}
          >
            <Text style={styles.buttonText}>Submit {item.subject}</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  subjectCard: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  subjectTitle: { fontSize: 18, fontWeight: "700", color: "#2c3e50" },
  faculty: { fontSize: 14, color: "#7f8c8d", marginBottom: 10 },
  studentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  studentName: { fontSize: 16, color: "#34495e" },
  input: {
    width: 80,
    backgroundColor: "#f1f1f1",
    padding: 8,
    borderRadius: 8,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2c3e50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "600" },
});