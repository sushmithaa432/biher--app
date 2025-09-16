import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import SubjectCard from "../components/SubjectCard";

const semestersData = [
  {
    sem: "Semester 1",
    subjects: [
      { name: "Subject 1", ca1: 20, ca2: 4, ca3: 1, assignment: 6, internal: 31, marks: 36, grade: "F" },
      { name: "Subject 2", ca1: 9, ca2: 15, ca3: 17, assignment: 2, internal: 43, marks: 40, grade: "F" },
    ],
    totalCredits: 20,
    obtainedCredits: 8,
  },
  {
    sem: "Semester 2",
    subjects: [
      { name: "Subject 1", ca1: 15, ca2: 12, ca3: 3, assignment: 5, internal: 30, marks: 35, grade: "C" },
    ],
    totalCredits: 22,
    obtainedCredits: 18,
  },
  // add semesters 3-8 similarly
];

export default function StudentDashboard() {
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);

  const toggleSemester = (sem: string) => {
    setSelectedSemester(selectedSemester === sem ? null : sem);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Jane Doe</Text>
      <Text>Roll No: BT2025101</Text>
      <Text>Dept: IT</Text>

      <Text style={styles.sidebarTitle}>Semester</Text>
      {semestersData.map((s, i) => (
        <TouchableOpacity key={i} onPress={() => toggleSemester(s.sem)} style={styles.semesterButton}>
          <Text style={{ fontWeight: "bold" }}>{s.sem}</Text>
        </TouchableOpacity>
      ))}

      {selectedSemester &&
        semestersData
          .filter((s) => s.sem === selectedSemester)
          .map((s, i) => (
            <View key={i} style={styles.subjectsContainer}>
              {s.subjects.map((subj, idx) => (
                <SubjectCard key={idx} subject={subj} />
              ))}
              <Text>Total Credits: {s.totalCredits}</Text>
              <Text>Obtained Credits: {s.obtainedCredits}</Text>
            </View>
          ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f5f5f5" },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 5 },
  sidebarTitle: { fontSize: 16, fontWeight: "bold", marginTop: 10, marginBottom: 5 },
  semesterButton: { padding: 8, backgroundColor: "#e0e0e0", marginVertical: 2, borderRadius: 4 },
  subjectsContainer: { marginTop: 10, paddingLeft: 10 },
});
