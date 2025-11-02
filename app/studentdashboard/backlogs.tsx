import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from "react-native";
import useApi from "../../scripts/UseApi";

// Sample data with marks
const semesters = [
  { semester: "Semester 1", subjects: [{ subject: "Programming in C", credits: 4, marks: 78 }, { subject: "Mathematics I", credits: 3, marks: 92 }] },
  { semester: "Semester 2", subjects: [{ subject: "Chemistry", credits: 3, marks: 65 }, { subject: "Physics", credits: 3, marks: 88 }] },
  { semester: "Semester 3", subjects: [{ subject: "Digital Electronics", credits: 3, marks: 74 }] },
  { semester: "Semester 4", subjects: [{ subject: "DBMS", credits: 3, marks: 95 }] },
  { semester: "Semester 5", subjects: [{ subject: "Compiler Design", credits: 4, marks: 80 }] },
  { semester: "Semester 6", subjects: [{ subject: "Distributed Systems", credits: 3, marks: 85 }] },
  { semester: "Semester 7", subjects: [{ subject: "Big Data Analytics", credits: 4, marks: 72 }] },
  { semester: "Semester 8", subjects: [{ subject: "Professional Elective III", credits: 3, marks: 90 }] },
];

// Get color gradient based on marks
const getColor = (marks: number) => {
  if (marks >= 85) return "#27ae60"; // Green
  if (marks >= 70) return "#f1c40f"; // Yellow
  return "#e74c3c"; // Red
};

const BacklogsPremium = () => {
  const [data, setData] = useState(semesters);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Backlogs & Marks Dashboard</Text>

      {data.map((sem, semIdx) => (
        <View key={semIdx} style={styles.card}>
          <Text style={styles.semTitle}>{sem.semester}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsContainer}>
            {sem.subjects.map((sub, subIdx) => (
              <View key={subIdx} style={styles.chip}>
                <Text style={styles.chipTitle}>{sub.subject}</Text>
                <Text style={styles.chipMarks}>{sub.marks}/100</Text>
                <View style={styles.progressBarBackground}>
                  <Animated.View style={[styles.progressBarFill, { width: `${sub.marks}%`, backgroundColor: getColor(sub.marks) }]} />
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8", padding: 15 },
  title: { fontSize: 26, fontWeight: "bold", color: "#2d3436", marginBottom: 20, textAlign: "center" },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 15, marginBottom: 15, elevation: 5, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 3 }, shadowRadius: 5 },
  semTitle: { fontSize: 18, fontWeight: "bold", color: "#2d3436", marginBottom: 12 },
  chipsContainer: { flexDirection: "row", gap: 12 },
  chip: { backgroundColor: "#f5f5f5", borderRadius: 12, padding: 12, width: 160, marginRight: 10 },
  chipTitle: { fontSize: 14, fontWeight: "600", color: "#2d3436", marginBottom: 6 },
  chipMarks: { fontSize: 12, fontWeight: "500", color: "#636e72", marginBottom: 6 },
  progressBarBackground: { width: "100%", height: 8, backgroundColor: "#dcdde1", borderRadius: 4 },
  progressBarFill: { height: 8, borderRadius: 4 },
});

export default BacklogsPremium;
