import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

// Interfaces
interface Subject {
  name: string;
  ca1: number;
  ca2: number;
  ca3: number;
  assignment: number;
  semMarks: number;
  grade: string;
}

interface Semester {
  sem: string;
  totalCredits: number;
  obtainedCredits: number;
  cgpa: number;
  subjects: Subject[];
}

// Enable LayoutAnimation for Android
if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

export default function SemesterView() {
  const semesters: Semester[] = [
    // Semester 1
    {
      sem: "Semester 1",
      totalCredits: 24,
      obtainedCredits: 22,
      cgpa: 8.2,
      subjects: [
        { name: "Mathematics I", ca1: 18, ca2: 20, ca3: 19, assignment: 10, semMarks: 85, grade: "A" },
        { name: "Physics I", ca1: 16, ca2: 17, ca3: 18, assignment: 9, semMarks: 75, grade: "B+" },
        { name: "Chemistry I", ca1: 15, ca2: 18, ca3: 16, assignment: 8, semMarks: 70, grade: "B" },
        { name: "English I", ca1: 19, ca2: 18, ca3: 20, assignment: 10, semMarks: 88, grade: "A+" },
        { name: "CS I", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 92, grade: "A+" },
      ],
    },
    // Semester 2
    {
      sem: "Semester 2",
      totalCredits: 25,
      obtainedCredits: 24,
      cgpa: 8.5,
      subjects: [
        { name: "Mathematics II", ca1: 17, ca2: 19, ca3: 18, assignment: 9, semMarks: 82, grade: "A" },
        { name: "Physics II", ca1: 18, ca2: 17, ca3: 19, assignment: 10, semMarks: 80, grade: "A" },
        { name: "Biology", ca1: 16, ca2: 17, ca3: 16, assignment: 8, semMarks: 72, grade: "B+" },
        { name: "English II", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 90, grade: "A+" },
        { name: "Programming", ca1: 19, ca2: 20, ca3: 20, assignment: 10, semMarks: 95, grade: "A+" },
      ],
    },
    // Semester 3
    {
      sem: "Semester 3",
      totalCredits: 26,
      obtainedCredits: 25,
      cgpa: 8.6,
      subjects: [
        { name: "Mathematics III", ca1: 18, ca2: 19, ca3: 17, assignment: 10, semMarks: 84, grade: "A" },
        { name: "Physics III", ca1: 17, ca2: 18, ca3: 17, assignment: 9, semMarks: 81, grade: "A" },
        { name: "Chemistry II", ca1: 16, ca2: 16, ca3: 16, assignment: 8, semMarks: 74, grade: "B+" },
        { name: "English III", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 89, grade: "A+" },
        { name: "Data Structures", ca1: 19, ca2: 20, ca3: 20, assignment: 10, semMarks: 94, grade: "A+" },
      ],
    },
    // Semester 4
    {
      sem: "Semester 4",
      totalCredits: 26,
      obtainedCredits: 24,
      cgpa: 8.4,
      subjects: [
        { name: "Mathematics IV", ca1: 18, ca2: 18, ca3: 17, assignment: 9, semMarks: 82, grade: "A" },
        { name: "Physics IV", ca1: 16, ca2: 17, ca3: 18, assignment: 9, semMarks: 78, grade: "B+" },
        { name: "Biology II", ca1: 17, ca2: 16, ca3: 16, assignment: 8, semMarks: 75, grade: "B+" },
        { name: "English IV", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 90, grade: "A+" },
        { name: "Algorithms", ca1: 19, ca2: 19, ca3: 20, assignment: 10, semMarks: 93, grade: "A+" },
      ],
    },
    // Semester 5
    {
      sem: "Semester 5",
      totalCredits: 27,
      obtainedCredits: 26,
      cgpa: 8.7,
      subjects: [
        { name: "Mathematics V", ca1: 19, ca2: 18, ca3: 18, assignment: 9, semMarks: 85, grade: "A" },
        { name: "Physics V", ca1: 17, ca2: 18, ca3: 19, assignment: 10, semMarks: 82, grade: "A" },
        { name: "English V", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 90, grade: "A+" },
        { name: "DBMS", ca1: 18, ca2: 19, ca3: 20, assignment: 10, semMarks: 92, grade: "A+" },
        { name: "Networking", ca1: 19, ca2: 19, ca3: 20, assignment: 10, semMarks: 93, grade: "A+" },
      ],
    },
    // Semester 6
    {
      sem: "Semester 6",
      totalCredits: 28,
      obtainedCredits: 27,
      cgpa: 8.8,
      subjects: [
        { name: "Mathematics VI", ca1: 18, ca2: 19, ca3: 19, assignment: 10, semMarks: 87, grade: "A" },
        { name: "English VI", ca1: 20, ca2: 20, ca3: 20, assignment: 10, semMarks: 95, grade: "A+" },
        { name: "OS", ca1: 19, ca2: 18, ca3: 20, assignment: 10, semMarks: 91, grade: "A+" },
        { name: "Software Engg", ca1: 18, ca2: 19, ca3: 19, assignment: 10, semMarks: 90, grade: "A+" },
        { name: "Web Dev", ca1: 19, ca2: 20, ca3: 20, assignment: 10, semMarks: 93, grade: "A+" },
      ],
    },
    // Semester 7
    {
      sem: "Semester 7",
      totalCredits: 28,
      obtainedCredits: 28,
      cgpa: 9.0,
      subjects: [
        { name: "AI", ca1: 20, ca2: 20, ca3: 20, assignment: 10, semMarks: 95, grade: "A+" },
        { name: "ML", ca1: 19, ca2: 19, ca3: 20, assignment: 10, semMarks: 92, grade: "A+" },
        { name: "Cyber Security", ca1: 18, ca2: 19, ca3: 20, assignment: 10, semMarks: 91, grade: "A+" },
        { name: "Mobile Dev", ca1: 19, ca2: 20, ca3: 20, assignment: 10, semMarks: 94, grade: "A+" },
        { name: "Cloud Computing", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 93, grade: "A+" },
      ],
    },
    // Semester 8
    {
      sem: "Semester 8",
      totalCredits: 28,
      obtainedCredits: 27,
      cgpa: 8.9,
      subjects: [
        { name: "Project", ca1: 20, ca2: 20, ca3: 20, assignment: 10, semMarks: 95, grade: "A+" },
        { name: "Internship", ca1: 19, ca2: 19, ca3: 20, assignment: 10, semMarks: 92, grade: "A+" },
        { name: "Elective I", ca1: 18, ca2: 19, ca3: 20, assignment: 10, semMarks: 91, grade: "A+" },
        { name: "Elective II", ca1: 19, ca2: 20, ca3: 19, assignment: 10, semMarks: 93, grade: "A+" },
        { name: "Seminar", ca1: 20, ca2: 19, ca3: 20, assignment: 10, semMarks: 94, grade: "A+" },
      ],
    },
  ];

  const [selectedSemIndex, setSelectedSemIndex] = useState(0);

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [selectedSemIndex]);

  const semester = semesters[selectedSemIndex];
  if (!semester) return <Text style={{ padding: 20 }}>Loading semester data...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.wrapper}>
        {/* Semester Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.semesterScroll}
        >
          {semesters.map((sem, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.semButton, selectedSemIndex === idx && styles.semButtonActive]}
              onPress={() => setSelectedSemIndex(idx)}
              activeOpacity={0.8}
            >
              <Text style={[styles.semText, selectedSemIndex === idx && styles.semTextActive]}>
                {sem.sem}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Summary */}
        <View style={styles.summary}>
          <Text style={styles.summaryText}>CGPA: {semester.cgpa?.toFixed(2) || "-"}</Text>
          <Text style={styles.summaryText}>
            Credits: {semester.obtainedCredits}/{semester.totalCredits}
          </Text>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={[styles.cell, { flex: 2 }]}>Subject</Text>
          <Text style={styles.cell}>CA1</Text>
          <Text style={styles.cell}>CA2</Text>
          <Text style={styles.cell}>CA3</Text>
          <Text style={styles.cell}>Assign</Text>
          <Text style={styles.cell}>Total</Text>
          <Text style={[styles.cell, { flex: 1 }]}>Sem Marks</Text>
          <Text style={[styles.cell, { flex: 1 }]}>Grade</Text>
        </View>

        {/* Table Rows */}
        {semester.subjects?.map((subj, idx) => (
          <View key={idx} style={[styles.tableRow, idx % 2 === 0 ? styles.rowEven : styles.rowOdd]}>
            <Text style={[styles.cell, { flex: 2 }]}>{subj.name}</Text>
            <Text style={styles.cell}>{subj.ca1}</Text>
            <Text style={styles.cell}>{subj.ca2}</Text>
            <Text style={styles.cell}>{subj.ca3}</Text>
            <Text style={styles.cell}>{subj.assignment}</Text>
            <Text style={styles.cell}>{subj.ca1 + subj.ca2 + subj.ca3 + subj.assignment}</Text>
            <Text style={[styles.cell, { flex: 1 }]}>{subj.semMarks}</Text>
            <Text style={[styles.cell, { flex: 1 }]}>{subj.grade}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  wrapper: {
    width: "90%",
    alignItems: "center",
  },
  semesterScroll: {
    paddingBottom: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  semButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginHorizontal: 8,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#007bff",
    backgroundColor: "#fff",
  },
  semButtonActive: {
    backgroundColor: "#007bff",
  },
  semText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007bff",
  },
  semTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 10,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: "600",
  },
  tableHeader: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "#007bff",
    paddingVertical: 8,
    borderRadius: 8,
  },
  tableRow: {
    flexDirection: "row",
    width: "100%",
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  rowEven: {
    backgroundColor: "#f0f0f0",
  },
  rowOdd: {
    backgroundColor: "#ffffff",
  },
  cell: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
  },
});
