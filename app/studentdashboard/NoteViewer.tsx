import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSearchParams } from "expo-router";

const notesData = [
  { subject: "Mathematics", title: "Algebra Notes.docx" },
  { subject: "Mathematics", title: "Integration Formulas.txt" },
  { subject: "Physics", title: "Mechanics Notes.pptx" },
  { subject: "Biology", title: "Chapter 1 Notes.pdf" },
  { subject: "Chemistry", title: "Organic Chemistry.pdf" },
];

const NoteViewer = () => {
  const params = useSearchParams();
  const subject = params.subject as string;

  const filteredNotes = notesData.filter((n) => n.subject === subject);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Notes for {subject}</Text>
      {filteredNotes.map((note, idx) => (
        <View key={idx} style={styles.noteCard}>
          <Text>{note.title}</Text>
        </View>
      ))}
      {filteredNotes.length === 0 && <Text>No notes available for this subject.</Text>}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f0f2f5" },
  heading: { fontSize: 20, fontWeight: "700", marginBottom: 16 },
  noteCard: { padding: 12, backgroundColor: "#fff", borderRadius: 8, marginBottom: 10 },
});

export default NoteViewer;
