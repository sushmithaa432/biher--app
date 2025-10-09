import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, Animated } from "react-native";

interface Subject {
  name: string;
  semMarks: number;
}

interface SemesterBacklog {
  sem: string;
  subjects: Subject[];
}

interface BacklogsProps {
  allBacklogs: SemesterBacklog[];
}

export default function Backlogs({ allBacklogs }: BacklogsProps) {
  const slideAnim = useRef<Animated.Value[]>([]).current;

  // Initialize animations array
  if (slideAnim.length === 0 && allBacklogs.length > 0) {
    allBacklogs.forEach(() => slideAnim.push(new Animated.Value(-200)));
  }

  useEffect(() => {
    const animations = slideAnim.map(anim =>
      Animated.timing(anim, { toValue: 0, duration: 400, useNativeDriver: true })
    );
    Animated.stagger(100, animations).start();
  }, [allBacklogs]);

  if (allBacklogs.length === 0) {
    return <Text style={styles.noBacklogs}>✅ No Backlogs!</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      {allBacklogs.map((s, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.semesterBlock,
            { transform: [{ translateX: slideAnim[idx] }] },
          ]}
        >
          <Text style={styles.semesterTitle}>{s.sem}</Text>
          {s.subjects.map((subj, i) => (
            <Text key={i} style={styles.subjectText}>
              ❌ {subj.name} (Marks: {subj.semMarks})
            </Text>
          ))}
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  noBacklogs: { color: "green", fontWeight: "bold", fontSize: 16, textAlign: "center", marginTop: 20 },
  semesterBlock: { marginBottom: 15, backgroundColor: "#ffe6e6", padding: 10, borderRadius: 6 },
  semesterTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 6 },
  subjectText: { color: "red", marginLeft: 10, marginVertical: 2 },
});
