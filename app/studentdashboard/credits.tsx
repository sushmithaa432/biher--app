import React from "react";
import { View, Text, StyleSheet, FlatList, ScrollView } from "react-native";
import { Circle, G, Svg } from "react-native-svg";
import APIService from "../../scripts/apiService";

const semesterCredits = [
  // same 8 semesters data as before
  {
    sem: "Semester 1",
    subjects: [
      { subject: "Mathematics I", code: "MA101", credits: 4, grade: "A+" },
      { subject: "Physics", code: "PH102", credits: 3, grade: "A" },
      { subject: "Programming in C", code: "CS103", credits: 4, grade: "B+" },
      { subject: "Engineering Graphics", code: "ME104", credits: 3, grade: "A" },
      { subject: "Environmental Studies", code: "ES105", credits: 2, grade: "O" },
    ],
  },
  {
    sem: "Semester 2",
    subjects: [
      { subject: "Mathematics II", code: "MA201", credits: 4, grade: "A" },
      { subject: "Chemistry", code: "CH202", credits: 3, grade: "B+" },
      { subject: "Data Structures", code: "CS203", credits: 4, grade: "A" },
      { subject: "Basic Electrical Engineering", code: "EE204", credits: 3, grade: "O" },
      { subject: "Communication Skills", code: "HS205", credits: 2, grade: "A+" },
    ],
  },
  {
    sem: "Semester 3",
    subjects: [
      { subject: "Discrete Mathematics", code: "MA301", credits: 4, grade: "A" },
      { subject: "Digital Electronics", code: "EC302", credits: 3, grade: "B+" },
      { subject: "Object Oriented Programming", code: "CS303", credits: 4, grade: "A+" },
      { subject: "Computer Architecture", code: "CS304", credits: 3, grade: "A" },
      { subject: "Operating Systems", code: "CS305", credits: 3, grade: "O" },
    ],
  },
  {
    sem: "Semester 4",
    subjects: [
      { subject: "Probability and Statistics", code: "MA401", credits: 4, grade: "A+" },
      { subject: "Database Management Systems", code: "CS402", credits: 3, grade: "A" },
      { subject: "Design and Analysis of Algorithms", code: "CS403", credits: 4, grade: "B+" },
      { subject: "Software Engineering", code: "CS404", credits: 3, grade: "A" },
      { subject: "Microprocessors", code: "EC405", credits: 3, grade: "A" },
    ],
  },
  {
    sem: "Semester 5",
    subjects: [
      { subject: "Computer Networks", code: "CS501", credits: 3, grade: "A" },
      { subject: "Theory of Computation", code: "CS502", credits: 3, grade: "A" },
      { subject: "Compiler Design", code: "CS503", credits: 4, grade: "B+" },
      { subject: "Web Technology", code: "IT504", credits: 3, grade: "A+" },
      { subject: "Open Elective I", code: "OE505", credits: 3, grade: "O" },
    ],
  },
  {
    sem: "Semester 6",
    subjects: [
      { subject: "Machine Learning", code: "IT601", credits: 4, grade: "A+" },
      { subject: "Distributed Systems", code: "CS602", credits: 3, grade: "A" },
      { subject: "Cloud Computing", code: "IT603", credits: 3, grade: "A" },
      { subject: "Mobile Application Development", code: "IT604", credits: 3, grade: "B+" },
      { subject: "Open Elective II", code: "OE605", credits: 3, grade: "A" },
    ],
  },
  {
    sem: "Semester 7",
    subjects: [
      { subject: "Big Data Analytics", code: "IT701", credits: 4, grade: "A+" },
      { subject: "Cyber Security", code: "IT702", credits: 3, grade: "A" },
      { subject: "Internet of Things", code: "IT703", credits: 3, grade: "B+" },
      { subject: "Professional Elective I", code: "PE704", credits: 3, grade: "A+" },
      { subject: "Mini Project", code: "IT705", credits: 2, grade: "O" },
    ],
  },
  {
    sem: "Semester 8",
    subjects: [
      { subject: "Project Work", code: "IT801", credits: 10, grade: "O" },
      { subject: "Professional Elective II", code: "PE802", credits: 3, grade: "A" },
      { subject: "Professional Elective III", code: "PE803", credits: 3, grade: "A+" },
    ],
  },
];

const Credits = () => {
  const totalCreditsEarned = semesterCredits.reduce(
    (sum, sem) => sum + sem.subjects.reduce((s, item) => s + item.credits, 0),
    0
  );
  const maxCredits = 180; // total credits possible
  const progress = totalCreditsEarned / maxCredits; // 0..1

  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const calculateTotalCredits = (subjects: any[]) =>
    subjects.reduce((sum, s) => sum + s.credits, 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Credits Overview</Text>

      {/* Circular Progress */}
      <View style={styles.progressContainer}>
        <Svg width={size} height={size}>
          <G rotation="-90" originX={size / 2} originY={size / 2}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#e6e6e6"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#0758af"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
            />
          </G>
        </Svg>
        <View style={styles.progressText}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#0758af" }}>
            {totalCreditsEarned}/{maxCredits}
          </Text>
          <Text style={{ color: "#0758af" }}>Credits Earned</Text>
        </View>
      </View>

      {/* Semester-wise Credits */}
      {semesterCredits.map((sem, index) => (
        <View key={index} style={styles.semCard}>
          <Text style={styles.semTitle}>{sem.sem}</Text>

          <View style={styles.header}>
            <Text style={[styles.headerText, { flex: 3 }]}>Subject</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Credits</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Grade</Text>
          </View>

          {sem.subjects.map((item, i) => (
            <View key={i} style={styles.row}>
              <View style={{ flex: 3 }}>
                <Text style={styles.subject}>{item.subject}</Text>
                <Text style={styles.code}>{item.code}</Text>
              </View>
              <Text style={[styles.cell, { flex: 1 }]}>{item.credits}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>{item.grade}</Text>
            </View>
          ))}

          <View style={styles.totalBox}>
            <Text style={styles.totalText}>
              Total Credits: {calculateTotalCredits(sem.subjects)}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.finalTotal}>
        <Text style={styles.finalTotalText}>
          Overall Total Credits: {totalCreditsEarned}/{maxCredits}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f9fc", padding: 10 },
  title: { fontSize: 22, fontWeight: "bold", color: "#0758af", textAlign: "center", marginBottom: 10 },
  progressContainer: { alignItems: "center", justifyContent: "center", marginBottom: 20 },
  progressText: { position: "absolute", alignItems: "center", justifyContent: "center" },
  semCard: { backgroundColor: "#fff", borderRadius: 12, padding: 10, marginBottom: 15, elevation: 3 },
  semTitle: { fontSize: 18, fontWeight: "bold", color: "#0758af", marginBottom: 6 },
  header: { flexDirection: "row", backgroundColor: "#0758af", padding: 8, borderRadius: 8 },
  headerText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 13 },
  row: { flexDirection: "row", backgroundColor: "#fefefe", marginTop: 6, padding: 8, borderRadius: 8, elevation: 1 },
  subject: { fontWeight: "600", color: "#333" },
  code: { color: "#666", fontSize: 12 },
  cell: { textAlign: "center", alignSelf: "center", color: "#222" },
  totalBox: { marginTop: 8, backgroundColor: "#e1ecff", padding: 8, borderRadius: 8, alignItems: "center" },
  totalText: { fontWeight: "bold", color: "#0758af" },
  finalTotal: { marginTop: 15, backgroundColor: "#0758af", padding: 12, borderRadius: 12, alignItems: "center" },
  finalTotalText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default Credits;
