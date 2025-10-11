// app/studentdashboard/feedback.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";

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
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    if (!feedbackText.trim() || !selectedFaculty) {
      Alert.alert("Error", "Please enter feedback before submitting.");
      return;
    }
    if (rating === 0) {
      Alert.alert("Error", "Please select a rating.");
      return;
    }

    Alert.alert(
      "Feedback Submitted",
      `Faculty: ${selectedFaculty}\nRating: ${rating} ⭐\n\n${feedbackText}`
    );

    setFeedbackText("");
    setFeedbackVisible(false);
    setRating(0);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity key={i} onPress={() => setRating(i)}>
          <Text style={[styles.star, i <= rating ? styles.starFilled : styles.starEmpty]}>
            ★
          </Text>
        </TouchableOpacity>
      );
    }
    return <View style={styles.starContainer}>{stars}</View>;
  };

  return (
    <ScrollView style={{ flex: 1, padding: 10 }}>
      {facultyProfiles.map((f) => (
        <View key={f.id} style={styles.facultyCard}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image source={f.pic} style={styles.facultyPic} />
            <Text style={{ fontWeight: "bold" }}>{f.name}</Text>
          </View>
          <TouchableOpacity
            style={styles.giveFeedbackBtn}
            onPress={() => {
              setSelectedFaculty(f.name);
              setFeedbackVisible(true);
            }}
          >
            <Text style={{ color: "#fff" }}>Give Feedback</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* Feedback Modal */}
      <Modal visible={feedbackVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 8 }}>
              Feedback for {selectedFaculty}
            </Text>

            {/* ⭐ Rating */}
            {renderStars()}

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
    </ScrollView>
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
  giveFeedbackBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: { backgroundColor: "#fff", padding: 15, borderRadius: 8, width: "85%" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginVertical: 8,
    backgroundColor: "#fff",
    minHeight: 80,
    textAlignVertical: "top",
  },
  addBtn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginVertical: 5,
  },
  starContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  star: {
    fontSize: 28,
    marginHorizontal: 4,
  },
  starFilled: { color: "#FFD700" }, // gold color
  starEmpty: { color: "#ccc" },
});
