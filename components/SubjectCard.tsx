import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Subject = {
  name: string;
  ca1: number;
  ca2: number;
  ca3: number;
  assignment: number;
  internal: number;
  semMarks: number;
  credits: number;
  backlogs: number;
};

type SubjectCardProps = {
  subject: Subject;
};

export default function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{subject.name}</Text>
      <Text>CA1: {subject.ca1}</Text>
      <Text>CA2: {subject.ca2}</Text>
      <Text>CA3: {subject.ca3}</Text>
      <Text>Assignment: {subject.assignment}</Text>
      <Text>Internal: {subject.internal}</Text>
      <Text>Sem Marks: {subject.semMarks}</Text>
      <Text>Credits: {subject.credits}</Text>
      <Text>Backlogs: {subject.backlogs}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  title: { fontSize: 18, fontWeight: "bold" },
});
