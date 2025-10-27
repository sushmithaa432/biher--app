import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import useApi from "../../scripts/UseApi";

export default function StudentStudyMaterials() {
  const {
    getAllSubjects,
    getStudyMaterials,
    recordMaterialView,
    recordMaterialDownload,
    loading,
    error,
  } = useApi();

  const [subjects, setSubjects] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: subData } = await getAllSubjects();
    if (subData) setSubjects(Array.isArray(subData) ? subData : []);

    const { data: matData } = await getStudyMaterials();
    if (matData) setMaterials(Array.isArray(matData) ? matData : []);
  };

  const handleViewMaterial = async (id: string) => {
    await recordMaterialView(id);
    Alert.alert("View recorded");
  };

  const handleDownload = async (id: string) => {
    await recordMaterialDownload(id);
    Alert.alert("Success", "Download tracked");
  };

  const filtered = selectedSubject
    ? materials.filter((m) => m.subject === selectedSubject)
    : materials;

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Subject Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subjectTabs}>
        <TouchableOpacity
          onPress={() => setSelectedSubject(null)}
          style={[styles.tab, !selectedSubject && styles.tabActive]}
        >
          <Text style={[styles.tabText, !selectedSubject && styles.tabTextActive]}>All</Text>
        </TouchableOpacity>
        {subjects.map((sub) => (
          <TouchableOpacity
            key={sub._id}
            onPress={() => setSelectedSubject(sub._id)}
            style={[styles.tab, selectedSubject === sub._id && styles.tabActive]}
          >
            <Text style={[styles.tabText, selectedSubject === sub._id && styles.tabTextActive]}>
              {sub.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Materials List */}
      <FlatList
        data={filtered}
        renderItem={({ item }) => (
          <View style={styles.materialCard}>
            <View style={styles.materialHeader}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name={item.category === "Notes" ? "document-text" : "file"}
                  size={32}
                  color="#0758af"
                />
              </View>
              <View style={styles.materialInfo}>
                <Text style={styles.materialTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.materialCategory}>{item.folder} • {item.category}</Text>
                <View style={styles.stats}>
                  <Text style={styles.stat}>👁 {item.views || 0}</Text>
                  <Text style={styles.stat}>⬇️ {item.downloads || 0}</Text>
                </View>
              </View>
            </View>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                onPress={() => handleViewMaterial(item._id)}
                style={styles.viewBtn}
              >
                <Ionicons name="eye" size={16} color="#fff" />
                <Text style={styles.btnText}>View</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDownload(item._id)}
                style={styles.downloadBtn}
              >
                <Ionicons name="download" size={16} color="#fff" />
                <Text style={styles.btnText}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-outline" size={48} color="#999" />
            <Text style={styles.emptyText}>No materials available</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb" },
  centerContent: { justifyContent: "center", alignItems: "center" },
  subjectTabs: { paddingHorizontal: 12, paddingVertical: 12, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#eee" },
  tab: { paddingHorizontal: 14, paddingVertical: 6, marginRight: 8, borderRadius: 16, backgroundColor: "#e0e0e0" },
  tabActive: { backgroundColor: "#0758af" },
  tabText: { fontSize: 13, fontWeight: "600", color: "#333" },
  tabTextActive: { color: "#fff" },
  listContent: { padding: 12 },
  materialCard: { backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 12, elevation: 2 },
  materialHeader: { flexDirection: "row", marginBottom: 12 },
  iconContainer: { width: 50, height: 50, borderRadius: 8, backgroundColor: "#f0f8ff", justifyContent: "center", alignItems: "center", marginRight: 12 },
  materialInfo: { flex: 1 },
  materialTitle: { fontSize: 15, fontWeight: "bold", color: "#333", marginBottom: 4 },
  materialCategory: { fontSize: 12, color: "#999", marginBottom: 6 },
  stats: { flexDirection: "row", gap: 12 },
  stat: { fontSize: 11, color: "#666" },
  buttonGroup: { flexDirection: "row", gap: 10 },
  viewBtn: { flex: 1, backgroundColor: "#0758af", paddingVertical: 8, borderRadius: 6, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 },
  downloadBtn: { flex: 1, backgroundColor: "#27ae60", paddingVertical: 8, borderRadius: 6, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 },
  btnText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 60 },
  emptyText: { fontSize: 14, color: "#999", marginTop: 12 },
  errorText: { fontSize: 16, color: "#e74c3c", fontWeight: "600" },
});
