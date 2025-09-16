import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface SubjectCardProps {
  name: string;
  marks: number;
  grade: string;
}

export default function SubjectCard({ name, marks, grade }: SubjectCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.details}>Marks: {marks}</Text>
      <Text style={styles.details}>Grade: {grade}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007bff",
  },
  details: {
    fontSize: 14,
    color: "#333",
    marginTop: 2,
  },
});
