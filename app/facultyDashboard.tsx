import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import SubjectCard from "../components/SubjectCard";

// Example data
const subjects = [
  {
    name: "Mathematics",
    ca1: 15,
    ca2: 18,
    ca3: 20,
    assignment: 10,
    internal: 18,
    semMarks: 80,
    credits: 4,
    backlogs: 0,
  },
  {
    name: "Physics",
    ca1: 14,
    ca2: 17,
    ca3: 19,
    assignment: 9,
    internal: 16,
    semMarks: 75,
    credits: 4,
    backlogs: 0,
  },
];

export default function FacultyDashboard() {
  return (
    <ScrollView style={styles.container}>
      {subjects.map((subject, i) => (
        <SubjectCard key={i} subject={subject} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
});
