import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from "react-native";

// Sample backlogs data
const semesters = [
  {
    semester: "Semester 1",
    subjects: [
      { subject: "Programming in C", credits: 4 },
      { subject: "Mathematics I", credits: 3 },
    ],
  },
  {
    semester: "Semester 2",
    subjects: [
      { subject: "Chemistry", credits: 3 },
      { subject: "Physics", credits: 3 },
    ],
  },
  {
    semester: "Semester 3",
    subjects: [
      { subject: "Digital Electronics", credits: 3 },
    ],
  },
  {
    semester: "Semester 4",
    subjects: [
      { subject: "DBMS", credits: 3 },
    ],
  },
  {
    semester: "Semester 5",
    subjects: [
      { subject: "Compiler Design", credits: 4 },
    ],
  },
  {
    semester: "Semester 6",
    subjects: [
      { subject: "Distributed Systems", credits: 3 },
    ],
  },
  {
    semester: "Semester 7",
    subjects: [
      { subject: "Big Data Analytics", credits: 4 },
    ],
  },
  {
    semester: "Semester 8",
    subjects: [
      { subject: "Professional Elective III", credits: 3 },
    ],
  },
];

const BacklogsExpandable = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const animValues = useRef(semesters.map(() => new Animated.Value(0))).current;

  const toggleExpand = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  useEffect(() => {
    semesters.forEach((_, idx) => {
      Animated.timing(animValues[idx], {
        toValue: expandedIndex === idx ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    });
  }, [expandedIndex]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Backlogs</Text>

      {semesters.map((sem, idx) => {
        const animatedHeight = animValues[idx].interpolate({
          inputRange: [0, 1],
          outputRange: [0, sem.subjects.length * 50], // adjust height per subject
        });

        return (
          <View key={idx} style={styles.card}>
            {/* Card Header */}
            <TouchableOpacity onPress={() => toggleExpand(idx)} style={styles.cardHeader}>
              <Text style={styles.semTitle}>{sem.semester}</Text>
              <View style={styles.badgeContainer}>
                {sem.subjects.map((_, i) => (
                  <View key={i} style={styles.badge} />
                ))}
              </View>
              <Text style={styles.emoji}>{expandedIndex === idx ? "🔽" : "▶️"}</Text>
            </TouchableOpacity>

            {/* Expandable Content */}
            <Animated.View style={{ height: animatedHeight, overflow: "hidden" }}>
              {sem.subjects.map((sub, i) => (
                <View key={i} style={styles.row}>
                  <Text style={[styles.cell, { flex: 4 }]}>{sub.subject}</Text>
                  <Text style={[styles.cell, { flex: 2 }]}>{sub.credits}</Text>
                </View>
              ))}
            </Animated.View>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8", padding: 15 },
  title: { fontSize: 24, fontWeight: "bold", color: "#0758af", textAlign: "center", marginBottom: 20 },
  card: { backgroundColor: "#fff", borderRadius: 12, marginBottom: 15, elevation: 4, overflow: "hidden" },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 15 },
  semTitle: { fontSize: 18, fontWeight: "bold", color: "#0758af" },
  badgeContainer: { flexDirection: "row", alignItems: "center" },
  badge: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#ff4d4d", marginHorizontal: 2 },
  emoji: { fontSize: 18 },
  row: { flexDirection: "row", paddingHorizontal: 15, height: 50, alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#eee" },
  cell: { textAlign: "center", fontSize: 14 },
});

export default BacklogsExpandable;
