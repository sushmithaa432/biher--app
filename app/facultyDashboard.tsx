import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import SubjectCard from "../components/SubjectCard";
import { Card, CardContent } from "../components/Card";
import { LineChart } from "react-native-chart-kit";
import { useRouter } from "expo-router";

const screenWidth = Dimensions.get("window").width;

export default function FacultyDashboard() {
  const router = useRouter();
  const [currentSem, setCurrentSem] = useState(0);

  const facultyInfo = { name: "Prof. John Smith", department: "Information Technology" };

  const semesters = Array.from({ length: 8 }, (_, i) => ({
    sem: `Semester ${i + 1}`,
    subjects: Array.from({ length: 5 }, (_, j) => ({
      name: `Subject ${j + 1}`,
      ca1: Math.floor(Math.random() * 21),
      ca2: Math.floor(Math.random() * 21),
      ca3: Math.floor(Math.random() * 21),
      assignment: Math.floor(Math.random() * 11),
      internal: Math.floor(Math.random() * 61),
      semMarks: Math.floor(Math.random() * 101),
      credits: 4,
      backlogs: Math.floor(Math.random() * 2),
    })),
  }));

  const semesterMarks = semesters.map(s => s.subjects.reduce((sum, sub) => sum + sub.semMarks, 0) / s.subjects.length);

  return (
    <ScrollView style={styles.container}>
      {/* Faculty Info */}
      <Card>
        <CardContent>
          <Text style={styles.title}>{facultyInfo.name}</Text>
          <Text>Department: {facultyInfo.department}</Text>
        </CardContent>
      </Card>

      {/* Semester Selector */}
      <ScrollView horizontal style={styles.semSelector} showsHorizontalScrollIndicator={false}>
        {semesters.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.semButton, currentSem === i && styles.semButtonActive]}
            onPress={() => setCurrentSem(i)}
          >
            <Text style={currentSem === i ? styles.semButtonTextActive : styles.semButtonText}>{s.sem}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Subjects */}
      {semesters[currentSem].subjects.map((sub, idx) => <SubjectCard key={idx} subject={sub} />)}

      {/* LineChart */}
      <Card>
        <CardContent>
          <Text style={styles.chartTitle}>Semester Performance (Average Marks)</Text>
          <LineChart
            data={{ labels: semesters.map(s => s.sem), datasets: [{ data: semesterMarks }] }}
            width={screenWidth - 20}
            height={220}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(0, 123, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              style: { borderRadius: 12 },
              propsForDots: { r: "6", strokeWidth: "2", stroke: "#007bff" },
            }}
            style={{ marginVertical: 8, borderRadius: 12 }}
          />
        </CardContent>
      </Card>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace("/")}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f0f2f5" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 5 },
  semSelector: { marginVertical: 10 },
  semButton: { paddingVertical: 8, paddingHorizontal: 15, backgroundColor: "#ddd", borderRadius: 20, marginHorizontal: 5 },
  semButtonActive: { backgroundColor: "#007bff" },
  semButtonText: { color: "#000" },
  semButtonTextActive: { color: "#fff", fontWeight: "bold" },
  chartTitle: { fontSize: 16, fontWeight: "bold", textAlign: "center", marginBottom: 5 },
  logoutBtn: { backgroundColor: "#ff4d4d", paddingVertical: 15, borderRadius: 8, alignItems: "center", marginVertical: 20 },
  logoutText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
