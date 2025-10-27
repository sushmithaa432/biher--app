import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useApi from "../../scripts/UseApi";

const Announcements = () => {
  const { getStudentAnnouncements, markAnnouncementAsRead, loading, error } = useApi();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all" | "read" | "unread">("all");
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    fetchUserId();
    fetchAnnouncements();
  }, []);

  const fetchUserId = async () => {
    const id = await AsyncStorage.getItem("userId");
    setUserId(id);
  };

  const fetchAnnouncements = async () => {
    const { data, error: apiError } = await getStudentAnnouncements();
    if (apiError) {
      Alert.alert("Error", apiError);
    } else if (data) {
      setAnnouncements(Array.isArray(data) ? data : []);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    const { error: apiError } = await markAnnouncementAsRead(id);
    if (apiError) {
      Alert.alert("Error", apiError);
    } else {
      Alert.alert("Success", "Marked as read");
      fetchAnnouncements();
    }
  };

  const filtered = announcements.filter((a) => {
    if (filter === "read") return a.readBy?.includes(userId);
    if (filter === "unread") return !a.readBy?.includes(userId);
    return true;
  });

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
        <Text style={{ marginTop: 10 }}>Loading announcements...</Text>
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
      <Text style={styles.heading}>📢 Announcements</Text>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {(["all", "read", "unread"] as const).map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)} ({filtered.length})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const isRead = item.readBy?.includes(userId);
          return (
            <View style={[styles.card, !isRead && styles.unreadCard]}>
              <View style={styles.cardHeader}>
                <Text style={styles.title}>{item.title}</Text>
                {!isRead && (
                  <View style={styles.unreadDot} />
                )}
              </View>
              <Text style={styles.faculty}>From: {item.facultyId?.name || "Faculty"}</Text>
              <Text style={styles.content}>{item.message}</Text>
              {item.isUrgent && <Text style={styles.urgentBadge}>⚠️ URGENT</Text>}
              {!isRead && (
                <TouchableOpacity onPress={() => handleMarkAsRead(item._id)} style={styles.markReadBtn}>
                  <Ionicons name="checkmark-circle-outline" size={16} color="#0758af" />
                  <Text style={styles.markReadText}>Mark as Read</Text>
                </TouchableOpacity>
              )}
              <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="checkmark-circle" size={48} color="#27ae60" />
            <Text style={styles.emptyText}>No announcements</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb", padding: 10 },
  centerContent: { justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginVertical: 10, color: "#0758af" },
  filterContainer: { flexDirection: "row", justifyContent: "space-around", marginBottom: 12, gap: 8 },
  filterBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: "#e0e0e0" },
  filterBtnActive: { backgroundColor: "#0758af" },
  filterText: { fontSize: 12, color: "#000", fontWeight: "600" },
  filterTextActive: { color: "#fff" },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 15, marginVertical: 6, elevation: 3 },
  unreadCard: { borderLeftWidth: 4, borderLeftColor: "#0758af", backgroundColor: "#f0f8ff" },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  title: { fontSize: 16, fontWeight: "bold", color: "#000", flex: 1 },
  unreadDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#0758af" },
  faculty: { fontSize: 13, fontWeight: "600", color: "#1976d2", marginBottom: 6 },
  content: { fontSize: 14, color: "#444", marginVertical: 8, lineHeight: 20 },
  urgentBadge: { color: "#e74c3c", fontWeight: "bold", fontSize: 12, marginBottom: 8 },
  markReadBtn: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 10, paddingVertical: 6 },
  markReadText: { color: "#0758af", fontWeight: "600", fontSize: 12 },
  date: { fontSize: 12, color: "#888", marginTop: 8, textAlign: "right" },
  errorText: { fontSize: 16, color: "#e74c3c", fontWeight: "600" },
  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 60 },
  emptyText: { fontSize: 16, color: "#999", marginTop: 12, fontWeight: "500" },
});

export default Announcements;
