import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useApi from "../../scripts/UseApi";

const getColor = (marks: number) => {
  if (marks >= 85) return "#27ae60";
  if (marks >= 70) return "#f1c40f";
  return "#e74c3c";
};

const Backlogs = () => {
  const { getStudentBacklogs, getAllMarks, loading, error } = useApi();
  const [backlogs, setBacklogs] = useState<any[]>([]);
  const [localLoading, setLocalLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBacklogs: 0,
    totalMarksLost: 0,
    lastAttempt: "N/A",
  });

  useEffect(() => {
    fetchBacklogsData();
  }, []);

  const fetchBacklogsData = async () => {
    try {
      setLocalLoading(true);
      
      // Fetch all marks
      const { data: allMarksData, error: marksError } = await getAllMarks();
      
      if (marksError) {
        Alert.alert("Error", marksError);
        setLocalLoading(false);
        return;
      }

      if (allMarksData && Array.isArray(allMarksData)) {
        // Filter failed subjects (marks < 40)
        const failedSubjects = allMarksData.filter((mark: any) => (mark.Final || 0) < 40);
        
        // Group by semester
        const groupedBySemons: any = {};
        failedSubjects.forEach((subject: any) => {
          if (!groupedBySemons[subject.semester]) {
            groupedBySemons[subject.semester] = [];
          }
          groupedBySemons[subject.semester].push({
            id: subject._id,
            subject: subject.subject,
            semester: subject.semester,
            marks: subject.Final || 0,
            maxMarks: 100,
            shortfall: 40 - (subject.Final || 0),
            grade: subject.grade || "F",
            lastAttempt: subject.updatedAt || new Date().toISOString(),
          });
        });

        // Calculate statistics
        let totalMarksLost = 0;
        failedSubjects.forEach((subject: any) => {
          totalMarksLost += 40 - (subject.Final || 0);
        });

        setStats({
          totalBacklogs: failedSubjects.length,
          totalMarksLost,
          lastAttempt: failedSubjects.length > 0 ? new Date(failedSubjects[0].updatedAt).toLocaleDateString() : "N/A",
        });

        // Flatten and sort by semester
        const flatBacklogs = Object.entries(groupedBySemons)
          .map(([sem, subjects]: [string, any]) => ({
            semester: parseInt(sem),
            semesterLabel: `Semester ${sem}`,
            subjects,
          }))
          .sort((a, b) => b.semester - a.semester);

        setBacklogs(flatBacklogs);
      }
      setLocalLoading(false);
    } catch (err) {
      console.error("Error fetching backlogs:", err);
      Alert.alert("Error", "Failed to load backlogs data");
      setLocalLoading(false);
    }
  };

  if (localLoading || loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#e74c3c" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading backlogs...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText}>Failed to load backlogs</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Backlogs & Marks Dashboard</Text>

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="warning" size={24} color="#e74c3c" />
          <Text style={styles.statLabel}>Total Backlogs</Text>
          <Text style={styles.statValue}>{stats.totalBacklogs}</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="trending-down" size={24} color="#f39c12" />
          <Text style={styles.statLabel}>Marks Shortfall</Text>
          <Text style={styles.statValue}>{stats.totalMarksLost}</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="calendar" size={24} color="#3498db" />
          <Text style={styles.statLabel}>Last Attempt</Text>
          <Text style={styles.statValueSmall}>{stats.lastAttempt}</Text>
        </View>
      </View>

      {/* Backlogs List */}
      {backlogs.length > 0 ? (
        backlogs.map((semData, semIndex) => (
          <View key={semIndex} style={styles.card}>
            <Text style={styles.semTitle}>{semData.semesterLabel}</Text>
            
            {semData.subjects.map((subject: any, subIndex: number) => (
              <View key={subIndex} style={styles.backlogItem}>
                <View style={styles.backlogHeader}>
                  <View style={styles.subjectInfo}>
                    <Text style={styles.subjectName}>{subject.subject}</Text>
                    <Text style={styles.marksInfo}>
                      Marks: {subject.marks}/100 | Shortfall: {subject.shortfall}
                    </Text>
                  </View>
                  <View style={[styles.gradeBadge, { backgroundColor: getColor(subject.marks) }]}>
                    <Text style={styles.gradeBadgeText}>{subject.grade}</Text>
                  </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBarContainer}>
                  <View style={styles.progressBarBackground}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${Math.min((subject.marks / 100) * 100, 100)}%`,
                          backgroundColor: getColor(subject.marks),
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressText}>{subject.marks}%</Text>
                </View>

                {/* Action Button */}
                <TouchableOpacity style={styles.retakeButton}>
                  <Ionicons name="refresh" size={16} color="#fff" />
                  <Text style={styles.retakeButtonText}>Register for Retake</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="checkmark-circle" size={64} color="#27ae60" />
          <Text style={styles.emptyTitle}>No Backlogs! 🎉</Text>
          <Text style={styles.emptyText}>You're doing great! Keep up the good work.</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8", padding: 15 },
  centerContent: { justifyContent: "center", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold", color: "#2d3436", marginBottom: 20, textAlign: "center" },
  
  statsContainer: { flexDirection: "row", marginBottom: 20, gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    elevation: 3,
  },
  statLabel: { fontSize: 11, color: "#666", marginTop: 6, fontWeight: "500" },
  statValue: { fontSize: 20, fontWeight: "bold", color: "#2d3436", marginTop: 4 },
  statValueSmall: { fontSize: 12, fontWeight: "600", color: "#2d3436", marginTop: 4, textAlign: "center" },

  card: { backgroundColor: "#fff", borderRadius: 14, padding: 15, marginBottom: 15, elevation: 5 },
  semTitle: { fontSize: 18, fontWeight: "bold", color: "#2d3436", marginBottom: 12, borderBottomWidth: 2, borderBottomColor: "#e74c3c", paddingBottom: 8 },

  backlogItem: { marginBottom: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  backlogHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 },
  subjectInfo: { flex: 1, marginRight: 10 },
  subjectName: { fontSize: 15, fontWeight: "600", color: "#2d3436" },
  marksInfo: { fontSize: 12, color: "#7f8c8d", marginTop: 4 },

  gradeBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  gradeBadgeText: { color: "#fff", fontWeight: "bold", fontSize: 14 },

  progressBarContainer: { marginBottom: 10 },
  progressBarBackground: { width: "100%", height: 10, backgroundColor: "#dcdde1", borderRadius: 5, overflow: "hidden" },
  progressBarFill: { height: "100%", borderRadius: 5 },
  progressText: { fontSize: 11, color: "#7f8c8d", marginTop: 4, fontWeight: "500" },

  retakeButton: {
    flexDirection: "row",
    backgroundColor: "#3498db",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  retakeButtonText: { color: "#fff", fontWeight: "600", fontSize: 12 },

  emptyContainer: { justifyContent: "center", alignItems: "center", paddingVertical: 60 },
  emptyTitle: { fontSize: 22, fontWeight: "bold", color: "#27ae60", marginTop: 16 },
  emptyText: { fontSize: 14, color: "#7f8c8d", marginTop: 8, textAlign: "center" },

  errorText: { fontSize: 16, color: "#e74c3c", fontWeight: "600" },
  retryText: { fontSize: 14, color: "#666", marginTop: 8 },
});

export default Backlogs;
