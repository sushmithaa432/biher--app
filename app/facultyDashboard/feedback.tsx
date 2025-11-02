// app/facultyDashboard/feedback.tsx
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { io } from "socket.io-client";
import useApi from "../../scripts/UseApi";

export default function FacultyFeedback() {
  const { getFacultyFeedback, loading, error } = useApi();
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [stats, setStats] = useState({
    avgRating: 0,
    totalFeedbacks: 0,
    avgTeachingQuality: 0,
    avgCommunication: 0,
    avgAvailability: 0,
    avgSubjectKnowledge: 0,
  });
  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    fetchFeedback();

    // Initialize socket connection
    const newSocket = io("http://172.29.95.215:5000");
    setSocket(newSocket);

    // Listen for real-time feedback updates
    newSocket.on('feedbackSubmitted', (data) => {
      console.log('New feedback received:', data);
      // Refresh feedback list
      fetchFeedback();
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const fetchFeedback = async () => {
    const { data } = await getFacultyFeedback();
    if (data) {
      setFeedbacks(Array.isArray(data) ? data : []);
      calculateStats(Array.isArray(data) ? data : []);
    }
  };

  const calculateStats = (feedbackList: any[]) => {
    if (feedbackList.length === 0) {
      setStats({
        avgRating: 0,
        totalFeedbacks: 0,
        avgTeachingQuality: 0,
        avgCommunication: 0,
        avgAvailability: 0,
        avgSubjectKnowledge: 0,
      });
      return;
    }

    const avgRating = (feedbackList.reduce((sum, f) => sum + (f.rating || 0), 0) / feedbackList.length).toFixed(1);
    const avgTeaching = (feedbackList.reduce((sum, f) => sum + (f.categories?.teachingQuality || 0), 0) / feedbackList.length).toFixed(1);
    const avgComm = (feedbackList.reduce((sum, f) => sum + (f.categories?.communicationSkills || 0), 0) / feedbackList.length).toFixed(1);
    const avgAvail = (feedbackList.reduce((sum, f) => sum + (f.categories?.availability || 0), 0) / feedbackList.length).toFixed(1);
    const avgSubject = (feedbackList.reduce((sum, f) => sum + (f.categories?.subjectKnowledge || 0), 0) / feedbackList.length).toFixed(1);

    setStats({
      avgRating: parseFloat(avgRating),
      totalFeedbacks: feedbackList.length,
      avgTeachingQuality: parseFloat(avgTeaching),
      avgCommunication: parseFloat(avgComm),
      avgAvailability: parseFloat(avgAvail),
      avgSubjectKnowledge: parseFloat(avgSubject),
    });
  };

  const StarRating = ({ value }: { value: number }) => (
    <View style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={star <= value ? "star" : "star-outline"}
          size={16}
          color="#f1c40f"
        />
      ))}
    </View>
  );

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
    <ScrollView style={styles.container}>
      {/* Statistics */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Feedback Statistics</Text>

        <View style={styles.mainStatCard}>
          <View style={styles.ratingCircle}>
            <Text style={styles.ratingValue}>{stats.avgRating}</Text>
            <Text style={styles.ratingLabel}>/ 5.0</Text>
          </View>
          <View>
            <StarRating value={Math.round(stats.avgRating)} />
            <Text style={styles.totalCount}>{stats.totalFeedbacks} feedback submitted</Text>
          </View>
        </View>

        {/* Category Breakdowns */}
        <View style={styles.categoriesGrid}>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryLabel}>Teaching Quality</Text>
            <Text style={styles.categoryValue}>{stats.avgTeachingQuality}</Text>
            <StarRating value={Math.round(stats.avgTeachingQuality)} />
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryLabel}>Communication</Text>
            <Text style={styles.categoryValue}>{stats.avgCommunication}</Text>
            <StarRating value={Math.round(stats.avgCommunication)} />
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryLabel}>Availability</Text>
            <Text style={styles.categoryValue}>{stats.avgAvailability}</Text>
            <StarRating value={Math.round(stats.avgAvailability)} />
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryLabel}>Subject Knowledge</Text>
            <Text style={styles.categoryValue}>{stats.avgSubjectKnowledge}</Text>
            <StarRating value={Math.round(stats.avgSubjectKnowledge)} />
          </View>
        </View>
      </View>

      {/* Feedbacks List */}
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Individual Feedback</Text>
      <FlatList
        scrollEnabled={false}
        data={feedbacks}
        renderItem={({ item }) => (
          <View style={styles.feedbackCard}>
            <View style={styles.feedbackHeader}>
              <Text style={styles.studentName}>
                {item.anonymous ? "Anonymous Student" : item.studentId?.name || "Student"}
              </Text>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingBadgeText}>{item.rating}⭐</Text>
              </View>
            </View>
            <Text style={styles.feedbackDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            {item.comments && (
              <Text style={styles.feedbackComment}>{item.comments}</Text>
            )}
            <View style={styles.categoriesBreakdown}>
              <View style={styles.breakdown}>
                <Text style={styles.breakdownLabel}>Quality</Text>
                <Text style={styles.breakdownValue}>{item.categories?.teachingQuality || 0}</Text>
              </View>
              <View style={styles.breakdown}>
                <Text style={styles.breakdownLabel}>Comm</Text>
                <Text style={styles.breakdownValue}>{item.categories?.communicationSkills || 0}</Text>
              </View>
              <View style={styles.breakdown}>
                <Text style={styles.breakdownLabel}>Avail</Text>
                <Text style={styles.breakdownValue}>{item.categories?.availability || 0}</Text>
              </View>
              <View style={styles.breakdown}>
                <Text style={styles.breakdownLabel}>Subject</Text>
                <Text style={styles.breakdownValue}>{item.categories?.subjectKnowledge || 0}</Text>
              </View>
            </View>
          </View>
        )}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="chatbox-outline" size={48} color="#999" />
            <Text style={styles.emptyText}>No feedback received yet</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb", padding: 16 },
  centerContent: { justifyContent: "center", alignItems: "center" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#0758af", marginBottom: 16 },
  statsSection: { marginBottom: 24 },
  mainStatCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginBottom: 16,
    elevation: 2,
  },
  ratingCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#e1ecff", justifyContent: "center", alignItems: "center" },
  ratingValue: { fontSize: 32, fontWeight: "bold", color: "#0758af" },
  ratingLabel: { fontSize: 12, color: "#999" },
  totalCount: { fontSize: 12, color: "#666", marginTop: 8 },
  categoriesGrid: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  categoryCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    width: "48%",
    alignItems: "center",
    elevation: 1,
  },
  categoryLabel: { fontSize: 11, color: "#666", fontWeight: "600", marginBottom: 6 },
  categoryValue: { fontSize: 18, fontWeight: "bold", color: "#0758af", marginBottom: 4 },
  feedbackCard: { backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 12, elevation: 2 },
  feedbackHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  studentName: { fontSize: 14, fontWeight: "600", color: "#333" },
  ratingBadge: { backgroundColor: "#f1c40f", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  ratingBadgeText: { fontSize: 12, fontWeight: "bold", color: "#fff" },
  feedbackDate: { fontSize: 12, color: "#999", marginBottom: 8 },
  feedbackComment: { fontSize: 13, color: "#555", lineHeight: 18, marginBottom: 10 },
  categoriesBreakdown: { flexDirection: "row", justifyContent: "space-around", paddingTop: 10, borderTopWidth: 1, borderTopColor: "#eee" },
  breakdown: { alignItems: "center" },
  breakdownLabel: { fontSize: 11, color: "#666", marginBottom: 4 },
  breakdownValue: { fontSize: 14, fontWeight: "bold", color: "#0758af" },
  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 60 },
  emptyText: { fontSize: 14, color: "#999", marginTop: 12 },
  errorText: { fontSize: 16, color: "#e74c3c", fontWeight: "600" },
});
