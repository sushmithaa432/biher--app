// app/facultyDashboard/feedback.tsx
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

interface Feedback {
  facultyId: number;
  rating: number;
  feedback: string;
}

interface FacultyFeedbackProps {
  facultyId: number; // the currently logged-in faculty id
  allFeedbacks: Feedback[]; // all feedback submitted by students
}

export default function FacultyFeedback({
  facultyId,
  allFeedbacks = [], // default empty array to avoid crashes
}: FacultyFeedbackProps) {
  // Only show feedback for this faculty
  const myFeedbacks = allFeedbacks.filter(fb => fb.facultyId === facultyId);

  return (
    <ScrollView style={{ flex: 1, padding: 10 }}>
      <Text style={styles.title}>Your Feedbacks</Text>

      {myFeedbacks.length === 0 && <Text>No feedback submitted yet.</Text>}

      {myFeedbacks.map((fb, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.rating}>⭐ {fb.rating}/5</Text>
          <Text>{fb.feedback}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1e40af",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  rating: {
    fontWeight: "bold",
    marginBottom: 6,
    color: "#2563eb",
  },
});
