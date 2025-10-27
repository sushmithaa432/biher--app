import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import useApi from "../../scripts/UseApi";

export default function StudentFeedback() {
  const { getFacultyList, submitFeedback, deleteFeedback, loading } = useApi();
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    facultyId: "",
    rating: 5,
    comments: "",
    anonymous: false,
    categories: {
      teachingQuality: 5,
      communicationSkills: 5,
      availability: 5,
      subjectKnowledge: 5,
    },
  });

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    const { data } = await getFacultyList();
    if (data) setFacultyList(Array.isArray(data) ? data : []);
  };

  const handleSubmit = async () => {
    if (!form.facultyId) {
      Alert.alert("Error", "Please select a faculty");
      return;
    }
    const { error } = await submitFeedback(form);
    if (error) {
      Alert.alert("Error", error);
    } else {
      Alert.alert("Success", "Feedback submitted!");
      setForm({
        facultyId: "",
        rating: 5,
        comments: "",
        anonymous: false,
        categories: { teachingQuality: 5, communicationSkills: 5, availability: 5, subjectKnowledge: 5 },
      });
      setShowForm(false);
    }
  };

  const RatingComponent = ({ value, onChange, label }: any) => (
    <View style={styles.ratingComponent}>
      <Text style={styles.ratingLabel}>{label}</Text>
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => onChange(star)}>
            <Ionicons name={star <= value ? "star" : "star-outline"} size={24} color="#f1c40f" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        onPress={() => setShowForm(true)}
        style={styles.submitBtn}
      >
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text style={styles.submitBtnText}>Submit Feedback</Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={showForm} animationType="slide">
        <ScrollView style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Submit Feedback</Text>
            <TouchableOpacity onPress={() => setShowForm(false)}>
              <Ionicons name="close" size={24} />
            </TouchableOpacity>
          </View>

          {/* Faculty Selector */}
          <Text style={styles.label}>Select Faculty *</Text>
          <View style={styles.facultyList}>
            {facultyList.map((fac) => (
              <TouchableOpacity
                key={fac._id}
                onPress={() => setForm({ ...form, facultyId: fac._id })}
                style={[styles.facultyItem, form.facultyId === fac._id && styles.facultyItemSelected]}
              >
                <View style={styles.facultyInfo}>
                  <Text style={[styles.facultyName, form.facultyId === fac._id && { fontWeight: "bold" }]}>
                    {fac.name}
                  </Text>
                  <Text style={styles.facultyDept}>{fac.department}</Text>
                </View>
                {form.facultyId === fac._id && (
                  <Ionicons name="checkmark-circle" size={24} color="#0758af" />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Ratings */}
          <View style={styles.ratingsSection}>
            <Text style={styles.sectionTitle}>Rate the Faculty</Text>
            <RatingComponent
              value={form.categories.teachingQuality}
              onChange={(v: number) => setForm({
                ...form,
                categories: { ...form.categories, teachingQuality: v },
              })}
              label="Teaching Quality"
            />
            <RatingComponent
              value={form.categories.communicationSkills}
              onChange={(v: number) => setForm({
                ...form,
                categories: { ...form.categories, communicationSkills: v },
              })}
              label="Communication Skills"
            />
            <RatingComponent
              value={form.categories.availability}
              onChange={(v: number) => setForm({
                ...form,
                categories: { ...form.categories, availability: v },
              })}
              label="Availability"
            />
            <RatingComponent
              value={form.categories.subjectKnowledge}
              onChange={(v: number) => setForm({
                ...form,
                categories: { ...form.categories, subjectKnowledge: v },
              })}
              label="Subject Knowledge"
            />
          </View>

          {/* Comments */}
          <Text style={styles.label}>Comments</Text>
          <TextInput
            placeholder="Share your feedback (optional)"
            value={form.comments}
            onChangeText={(text) => setForm({ ...form, comments: text })}
            multiline
            numberOfLines={4}
            style={styles.textarea}
          />

          {/* Anonymous */}
          <TouchableOpacity
            onPress={() => setForm({ ...form, anonymous: !form.anonymous })}
            style={styles.checkboxContainer}
          >
            <Ionicons name={form.anonymous ? "checkbox" : "square-outline"} size={24} color="#0758af" />
            <Text style={styles.checkboxLabel}>Submit Anonymously</Text>
          </TouchableOpacity>

          {/* Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity onPress={handleSubmit} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Submit Feedback</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowForm(false)} style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb", padding: 16 },
  centerContent: { justifyContent: "center", alignItems: "center" },
  submitBtn: {
    flexDirection: "row",
    backgroundColor: "#0758af",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  submitBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  modalContent: { flex: 1, padding: 16, backgroundColor: "#fff" },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#0758af" },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 10, marginTop: 16 },
  facultyList: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, marginBottom: 20 },
  facultyItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  facultyItemSelected: { backgroundColor: "#f0f8ff" },
  facultyInfo: { flex: 1 },
  facultyName: { fontSize: 14, color: "#333" },
  facultyDept: { fontSize: 12, color: "#999", marginTop: 4 },
  ratingsSection: { marginTop: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", color: "#0758af", marginBottom: 16 },
  ratingComponent: { marginBottom: 16 },
  ratingLabel: { fontSize: 13, fontWeight: "600", marginBottom: 8, color: "#333" },
  starsContainer: { flexDirection: "row", gap: 8 },
  textarea: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, minHeight: 100, textAlignVertical: "top" },
  checkboxContainer: { flexDirection: "row", alignItems: "center", marginTop: 16, gap: 10 },
  checkboxLabel: { fontSize: 14, color: "#333" },
  buttonGroup: { gap: 12, marginTop: 20, marginBottom: 40 },
  primaryBtn: { backgroundColor: "#0758af", padding: 14, borderRadius: 8, alignItems: "center" },
  primaryBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  secondaryBtn: { backgroundColor: "#e0e0e0", padding: 14, borderRadius: 8, alignItems: "center" },
  secondaryBtnText: { color: "#333", fontWeight: "600", fontSize: 16 },
});
