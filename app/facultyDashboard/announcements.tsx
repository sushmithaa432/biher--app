import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import useApi from "../../scripts/UseApi";

export default function FacultyAnnouncements() {
  const {
    getFacultyAnnouncements,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    loading,
  } = useApi();

  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", message: "", isUrgent: false, semester: 1, department: "" });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    const { data } = await getFacultyAnnouncements();
    if (data) setAnnouncements(Array.isArray(data) ? data : []);
  };

  const handleCreate = async () => {
    if (!form.title || !form.message) {
      Alert.alert("Error", "Title and message required");
      return;
    }
    const { error } = await createAnnouncement(form);
    if (!error) {
      Alert.alert("Success", "Announcement created!");
      resetForm();
      fetchAnnouncements();
    } else {
      Alert.alert("Error", error);
    }
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    const { error } = await updateAnnouncement(editingId, form);
    if (!error) {
      Alert.alert("Success", "Updated!");
      resetForm();
      fetchAnnouncements();
    } else {
      Alert.alert("Error", error);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Delete?", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          const { error } = await deleteAnnouncement(id);
          if (!error) {
            Alert.alert("Success", "Deleted!");
            fetchAnnouncements();
          } else {
            Alert.alert("Error", error);
          }
        },
      },
    ]);
  };

  const resetForm = () => {
    setForm({ title: "", message: "", isUrgent: false, semester: 1, department: "" });
    setEditingId(null);
    setShowModal(false);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          resetForm();
          setShowModal(true);
        }}
        style={styles.createBtn}
      >
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text style={styles.createBtnText}>New Announcement</Text>
      </TouchableOpacity>

      <FlatList
        data={announcements}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>
                  {new Date(item.createdAt).toLocaleDateString()} • Semester {item.semester}
                </Text>
              </View>
              {item.isUrgent && <Text style={styles.urgentBadge}>⚠️ URGENT</Text>}
            </View>
            <Text style={styles.message}>{item.message}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => {
                  setEditingId(item._id);
                  setForm({
                    title: item.title,
                    message: item.message,
                    isUrgent: item.isUrgent,
                    semester: item.semester,
                    department: item.department,
                  });
                  setShowModal(true);
                }}
              >
                <Ionicons name="pencil" size={20} color="#0758af" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item._id)}>
                <Ionicons name="trash" size={20} color="#e74c3c" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="megaphone-outline" size={48} color="#999" />
            <Text style={styles.emptyText}>No announcements yet</Text>
          </View>
        }
      />

      {/* Modal */}
      <Modal visible={showModal} animationType="slide">
        <ScrollView style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingId ? "Edit" : "Create"} Announcement
            </Text>
            <TouchableOpacity onPress={resetForm}>
              <Ionicons name="close" size={24} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Title *</Text>
          <TextInput
            placeholder="Announcement title"
            value={form.title}
            onChangeText={(text) => setForm({ ...form, title: text })}
            style={styles.input}
          />

          <Text style={styles.label}>Message *</Text>
          <TextInput
            placeholder="Announcement message"
            value={form.message}
            onChangeText={(text) => setForm({ ...form, message: text })}
            multiline
            numberOfLines={5}
            style={[styles.input, styles.textarea]}
          />

          <Text style={styles.label}>Semester</Text>
          <View style={styles.semesterContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <TouchableOpacity
                key={sem}
                onPress={() => setForm({ ...form, semester: sem })}
                style={[styles.semBtn, form.semester === sem && styles.semBtnActive]}
              >
                <Text style={[styles.semBtnText, form.semester === sem && styles.semBtnTextActive]}>
                  {sem}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            onPress={() => setForm({ ...form, isUrgent: !form.isUrgent })}
            style={styles.checkbox}
          >
            <Ionicons name={form.isUrgent ? "checkbox" : "square-outline"} size={24} color="#0758af" />
            <Text style={styles.checkboxLabel}>Mark as Urgent</Text>
          </TouchableOpacity>

          <View style={styles.buttonGroup}>
            <TouchableOpacity
              onPress={editingId ? handleUpdate : handleCreate}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnText}>{editingId ? "Update" : "Create"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={resetForm} style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb" },
  centerContent: { justifyContent: "center", alignItems: "center" },
  createBtn: {
    flexDirection: "row",
    backgroundColor: "#0758af",
    margin: 16,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  createBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  card: { backgroundColor: "#fff", margin: 12, padding: 16, borderRadius: 12, elevation: 2 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 },
  title: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 4 },
  meta: { fontSize: 12, color: "#999" },
  urgentBadge: { color: "#e74c3c", fontWeight: "bold", paddingHorizontal: 8, paddingVertical: 4, backgroundColor: "#ffe0e0", borderRadius: 4 },
  message: { fontSize: 14, color: "#555", lineHeight: 20, marginBottom: 12 },
  actions: { flexDirection: "row", gap: 16 },
  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 80 },
  emptyText: { fontSize: 14, color: "#999", marginTop: 12 },
  modalContent: { flex: 1, backgroundColor: "#fff", padding: 16 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#0758af" },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginTop: 16, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, fontSize: 14 },
  textarea: { minHeight: 100, textAlignVertical: "top" },
  semesterContainer: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  semBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, backgroundColor: "#e0e0e0" },
  semBtnActive: { backgroundColor: "#0758af" },
  semBtnText: { fontSize: 12, fontWeight: "600", color: "#333" },
  semBtnTextActive: { color: "#fff" },
  checkbox: { flexDirection: "row", alignItems: "center", marginTop: 16, gap: 10 },
  checkboxLabel: { fontSize: 14, color: "#333" },
  buttonGroup: { gap: 12, marginTop: 24, marginBottom: 40 },
  primaryBtn: { backgroundColor: "#0758af", padding: 14, borderRadius: 8, alignItems: "center" },
  primaryBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  secondaryBtn: { backgroundColor: "#e0e0e0", padding: 14, borderRadius: 8, alignItems: "center" },
  secondaryBtnText: { color: "#333", fontWeight: "600", fontSize: 16 },
});
