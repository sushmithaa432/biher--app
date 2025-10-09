// app/studentdashboard/feedback.tsx
import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, Modal, TextInput, Alert, StyleSheet } from "react-native";

interface Faculty {
  id: number;
  name: string;
  pic: any;
}

interface FeedbackProps {
  facultyProfiles: Faculty[];
}

export default function Feedback({ facultyProfiles }: FeedbackProps) {
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackVisible, setFeedbackVisible] = useState(false);

  const handleSubmit = () => {
    if (feedbackText.trim() && selectedFaculty) {
      Alert.alert(
        "Feedback Submitted",
        `Faculty: ${selectedFaculty}\n\n${feedbackText}`
      );
      setFeedbackText("");
      setFeedbackVisible(false);
    }
  };

  return (
    <View>
      {facultyProfiles.map(f => (
        <View key={f.id} style={styles.facultyCard}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image source={f.pic} style={styles.facultyPic} />
            <Text style={{ fontWeight: "bold" }}>{f.name}</Text>
          </View>
          <TouchableOpacity
            style={styles.giveFeedbackBtn}
            onPress={() => { setSelectedFaculty(f.name); setFeedbackVisible(true); }}
          >
            <Text style={{ color: "#fff" }}>Give Feedback</Text>
          </TouchableOpacity>
        </View>
      ))}

      <Modal visible={feedbackVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              Feedback for {selectedFaculty}
            </Text>
            <TextInput
              multiline
              style={styles.input}
              placeholder="Enter feedback"
              value={feedbackText}
              onChangeText={setFeedbackText}
            />
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TouchableOpacity
                style={[styles.addBtn, { flex: 1, marginRight: 5 }]}
                onPress={handleSubmit}
              >
                <Text style={{ color: "#fff", textAlign: "center" }}>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: "gray", flex: 1, marginLeft: 5 }]}
                onPress={() => setFeedbackVisible(false)}
              >
                <Text style={{ color: "#fff", textAlign: "center" }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  facultyCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 10,
    marginVertical: 6,
    borderRadius: 8,
  },
  facultyPic: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  giveFeedbackBtn: { backgroundColor: "#007bff", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalBox: { backgroundColor: "#fff", padding: 15, borderRadius: 8, width: "85%" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginVertical: 8, backgroundColor: "#fff" },
  addBtn: { backgroundColor: "#007bff", padding: 10, borderRadius: 6, alignItems: "center", marginVertical: 5 },
});
