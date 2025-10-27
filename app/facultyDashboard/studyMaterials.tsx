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
    View
} from "react-native";
import useApi from "../../scripts/UseApi";

export default function FacultyStudyMaterials() {
  const {
    getMaterialsBySubject,
    uploadStudyMaterial,
    updateStudyMaterial,
    deleteStudyMaterial,
    loading,
    error,
  } = useApi();

  const [materials, setMaterials] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    subject: "",
    category: "Notes",
    folder: "General",
    semester: 4,
    link: "",
    fileUrl: "https://example.com/file.pdf",
  });

  const categories = ["Notes", "Books", "Videos", "Practice", "Solutions", "Other"];
  const folders = ["General", "CSE", "ECE", "Mechanical", "Civil"];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    const { data } = await getMaterialsBySubject("All");
    if (data) {
      setMaterials(Array.isArray(data) ? data : []);
    }
  };

  const handleCreate = async () => {
    if (!form.title || !form.subject) {
      Alert.alert("Error", "Title and Subject are required");
      return;
    }

    const { error: apiError } = await uploadStudyMaterial(form);
    if (apiError) {
      Alert.alert("Error", apiError);
    } else {
      Alert.alert("Success", "Study material created!");
      resetForm();
      fetchMaterials();
    }
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    const { error: apiError } = await updateStudyMaterial(editingId, form);
    if (apiError) {
      Alert.alert("Error", apiError);
    } else {
      Alert.alert("Success", "Study material updated!");
      resetForm();
      fetchMaterials();
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Delete Material", "Are you sure you want to delete this material?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          const { error: apiError } = await deleteStudyMaterial(id);
          if (apiError) {
            Alert.alert("Error", apiError);
          } else {
            Alert.alert("Success", "Material deleted!");
            fetchMaterials();
          }
        },
        style: "destructive",
      },
    ]);
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      subject: "",
      category: "Notes",
      folder: "General",
      semester: 4,
      link: "",
      fileUrl: "https://example.com/file.pdf",
    });
    setEditingId(null);
    setShowModal(false);
  };

  const handleEdit = (material: any) => {
    setEditingId(material._id);
    setForm({
      title: material.title,
      description: material.description || "",
      subject: material.subject,
      category: material.category,
      folder: material.folder,
      semester: material.semester || 4,
      link: material.link || "",
      fileUrl: material.fileUrl,
    });
    setShowModal(true);
  };

  if (loading && materials.length === 0) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Study Materials</Text>
        <TouchableOpacity
          onPress={() => {
            resetForm();
            setShowModal(true);
          }}
          style={styles.createBtn}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Materials List */}
      <FlatList
        data={materials}
        renderItem={({ item }) => (
          <View style={styles.materialCard}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name={
                    item.category === "Videos"
                      ? "play-circle"
                      : item.category === "Books"
                      ? "book"
                      : item.category === "Practice"
                      ? "pencil"
                      : "document"
                  }
                  size={28}
                  color="#0758af"
                />
              </View>
              <View style={styles.titleContainer}>
                <Text style={styles.materialTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.category}>{item.category} • {item.folder}</Text>
              </View>
            </View>

            {/* Description */}
            {item.description && (
              <Text style={styles.description}>{item.description}</Text>
            )}

            {/* Details */}
            <View style={styles.details}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Subject:</Text>
                <Text style={styles.detailValue}>{item.subject}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Sem:</Text>
                <Text style={styles.detailValue}>{item.semester}</Text>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.stats}>
              <View style={styles.stat}>
                <Ionicons name="eye" size={16} color="#666" />
                <Text style={styles.statText}>{item.views || 0} Views</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="download" size={16} color="#666" />
                <Text style={styles.statText}>{item.downloads || 0} Downloads</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => handleEdit(item)}
                style={[styles.actionBtn, styles.editBtn]}
              >
                <Ionicons name="pencil" size={16} color="#fff" />
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item._id)}
                style={[styles.actionBtn, styles.deleteBtn]}
              >
                <Ionicons name="trash" size={16} color="#fff" />
                <Text style={styles.actionText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-outline" size={48} color="#999" />
            <Text style={styles.emptyText}>No study materials yet</Text>
            <Text style={styles.emptySubtext}>Tap + to create your first material</Text>
          </View>
        }
      />

      {/* Modal */}
      <Modal visible={showModal} animationType="slide">
        <ScrollView style={styles.modalContainer}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingId ? "Edit Material" : "Create Material"}
            </Text>
            <TouchableOpacity onPress={resetForm}>
              <Ionicons name="close" size={28} color="#0758af" />
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View style={styles.form}>
            {/* Title */}
            <Text style={styles.label}>Title *</Text>
            <TextInput
              placeholder="e.g., Data Structures Fundamentals"
              value={form.title}
              onChangeText={(text) => setForm({ ...form, title: text })}
              style={styles.input}
            />

            {/* Subject */}
            <Text style={styles.label}>Subject *</Text>
            <TextInput
              placeholder="e.g., Data Structures"
              value={form.subject}
              onChangeText={(text) => setForm({ ...form, subject: text })}
              style={styles.input}
            />

            {/* Description */}
            <Text style={styles.label}>Description</Text>
            <TextInput
              placeholder="Describe the material..."
              value={form.description}
              onChangeText={(text) => setForm({ ...form, description: text })}
              multiline
              numberOfLines={3}
              style={[styles.input, styles.textarea]}
            />

            {/* Category */}
            <Text style={styles.label}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setForm({ ...form, category: cat })}
                  style={[
                    styles.option,
                    form.category === cat && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      form.category === cat && styles.optionTextSelected,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Folder */}
            <Text style={styles.label}>Folder/Department</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
              {folders.map((folder) => (
                <TouchableOpacity
                  key={folder}
                  onPress={() => setForm({ ...form, folder })}
                  style={[
                    styles.option,
                    form.folder === folder && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      form.folder === folder && styles.optionTextSelected,
                    ]}
                  >
                    {folder}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Semester */}
            <Text style={styles.label}>Semester</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
              {semesters.map((sem) => (
                <TouchableOpacity
                  key={sem}
                  onPress={() => setForm({ ...form, semester: sem })}
                  style={[
                    styles.option,
                    form.semester === sem && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      form.semester === sem && styles.optionTextSelected,
                    ]}
                  >
                    {sem}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Link (Optional) */}
            <Text style={styles.label}>External Link (Optional)</Text>
            <TextInput
              placeholder="e.g., https://drive.google.com/..."
              value={form.link}
              onChangeText={(text) => setForm({ ...form, link: text })}
              style={styles.input}
            />

            {/* File URL */}
            <Text style={styles.label}>File URL</Text>
            <TextInput
              placeholder="File download URL"
              value={form.fileUrl}
              onChangeText={(text) => setForm({ ...form, fileUrl: text })}
              style={styles.input}
            />

            {/* Action Buttons */}
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                onPress={editingId ? handleUpdate : handleCreate}
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryBtnText}>
                  {editingId ? "Update" : "Create"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={resetForm} style={styles.secondaryBtn}>
                <Text style={styles.secondaryBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb" },
  centerContent: { justifyContent: "center", alignItems: "center" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#0758af" },
  createBtn: {
    backgroundColor: "#0758af",
    borderRadius: 50,
    padding: 8,
  },

  listContent: { padding: 12 },
  materialCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },

  cardHeader: { flexDirection: "row", marginBottom: 12, gap: 12 },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: "#f0f8ff",
    justifyContent: "center",
    alignItems: "center",
  },
  titleContainer: { flex: 1, justifyContent: "center" },
  materialTitle: { fontSize: 15, fontWeight: "bold", color: "#333", marginBottom: 4 },
  category: { fontSize: 12, color: "#999" },

  description: { fontSize: 13, color: "#666", lineHeight: 18, marginBottom: 10 },

  details: { flexDirection: "row", gap: 16, marginBottom: 10 },
  detailItem: { flex: 1 },
  detailLabel: { fontSize: 11, color: "#999", fontWeight: "600" },
  detailValue: { fontSize: 13, color: "#333", fontWeight: "500", marginTop: 2 },

  stats: { flexDirection: "row", gap: 12, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#eee", marginBottom: 10 },
  stat: { flexDirection: "row", alignItems: "center", gap: 6 },
  statText: { fontSize: 12, color: "#666" },

  actions: { flexDirection: "row", gap: 8 },
  actionBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 },
  editBtn: { backgroundColor: "#2563eb" },
  deleteBtn: { backgroundColor: "#e74c3c" },
  actionText: { color: "#fff", fontWeight: "600", fontSize: 12 },

  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 80 },
  emptyText: { fontSize: 16, color: "#999", marginTop: 12, fontWeight: "600" },
  emptySubtext: { fontSize: 13, color: "#bbb", marginTop: 4 },

  modalContainer: { flex: 1, backgroundColor: "#fff" },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#0758af" },

  form: { padding: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginTop: 14, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, fontSize: 14, marginBottom: 4 },
  textarea: { minHeight: 80, textAlignVertical: "top" },

  optionsScroll: { marginBottom: 12 },
  option: { paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, borderRadius: 16, backgroundColor: "#e0e0e0", borderWidth: 1, borderColor: "#ddd" },
  optionSelected: { backgroundColor: "#0758af", borderColor: "#0758af" },
  optionText: { fontSize: 12, fontWeight: "600", color: "#333" },
  optionTextSelected: { color: "#fff" },

  buttonGroup: { gap: 12, marginTop: 24, marginBottom: 40 },
  primaryBtn: { backgroundColor: "#0758af", padding: 14, borderRadius: 8, alignItems: "center" },
  primaryBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  secondaryBtn: { backgroundColor: "#e0e0e0", padding: 14, borderRadius: 8, alignItems: "center" },
  secondaryBtnText: { color: "#333", fontWeight: "600", fontSize: 16 },
});
