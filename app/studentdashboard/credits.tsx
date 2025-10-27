import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Circle, G, Svg } from "react-native-svg";
import useApi from "../../scripts/UseApi";

const Credits = () => {
  const { getSemesterMarks, getAllMarks, getMarksStats, loading, error } = useApi();
  const [semesters, setSemesters] = useState<any[]>([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [obtainedCredits, setObtainedCredits] = useState(0);
  const [localLoading, setLocalLoading] = useState(true);

  useEffect(() => {
    fetchCreditsData();
  }, []);

  const fetchCreditsData = async () => {
    try {
      setLocalLoading(true);
      // Fetch all marks to calculate credits
      const { data: allMarksData, error: marksError } = await getAllMarks();
      
      if (marksError) {
        Alert.alert("Error", marksError);
        setLocalLoading(false);
        return;
      }

      if (allMarksData && Array.isArray(allMarksData)) {
        // Group by semester
        const groupedBySem: any = {};
        allMarksData.forEach((mark: any) => {
          if (!groupedBySem[mark.semester]) {
            groupedBySem[mark.semester] = {
              sem: `Semester ${mark.semester}`,
              subjects: [],
              totalCredits: 0,
              earnedCredits: 0,
            };
          }
          
          groupedBySem[mark.semester].subjects.push({
            subject: mark.subject,
            code: mark.subject.substring(0, 6).toUpperCase(),
            credits: mark.credits || 3,
            grade: mark.grade || "N/A",
            marks: mark.Final || 0,
          });
          
          groupedBySem[mark.semester].totalCredits += mark.credits || 3;
          
          // Award credits only if passed (marks >= 40)
          if ((mark.Final || 0) >= 40) {
            groupedBySem[mark.semester].earnedCredits += mark.credits || 3;
          }
        });

        const semestersArray = Object.values(groupedBySem).sort((a: any, b: any) => {
          const aNum = parseInt(a.sem.split(" ")[1]);
          const bNum = parseInt(b.sem.split(" ")[1]);
          return aNum - bNum;
        });

        setSemesters(semestersArray);

        // Calculate totals
        const total = semestersArray.reduce((sum: number, sem: any) => sum + sem.totalCredits, 0);
        const earned = semestersArray.reduce((sum: number, sem: any) => sum + sem.earnedCredits, 0);
        
        setTotalCredits(total);
        setObtainedCredits(earned);
      }
      setLocalLoading(false);
    } catch (err) {
      console.error("Error fetching credits:", err);
      Alert.alert("Error", "Failed to load credits data");
      setLocalLoading(false);
    }
  };

  const maxCredits = 180;
  const progress = totalCredits > 0 ? Math.min(obtainedCredits / maxCredits, 1) : 0;

  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const calculateTotalCredits = (subjects: any[]) =>
    subjects.reduce((sum, s) => sum + s.credits, 0);

  if (localLoading || loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading credits...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText}>Failed to load credits data</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Credits Overview</Text>

      {/* Circular Progress */}
      <View style={styles.progressContainer}>
        <Svg width={size} height={size}>
          <G rotation="-90" originX={size / 2} originY={size / 2}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#e6e6e6"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#0758af"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
            />
          </G>
        </Svg>
        <View style={styles.progressText}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#0758af" }}>
            {obtainedCredits}/{maxCredits}
          </Text>
          <Text style={{ color: "#0758af" }}>Credits Earned</Text>
        </View>
      </View>

      {/* Semester-wise Credits */}
      {semesters.length > 0 ? (
        semesters.map((sem, index) => (
          <View key={index} style={styles.semCard}>
            <Text style={styles.semTitle}>{sem.sem}</Text>
            
            <View style={styles.creditsInfo}>
              <View style={styles.infoBadge}>
                <Text style={styles.infoBadgeLabel}>Earned</Text>
                <Text style={styles.infoBadgeValue}>{sem.earnedCredits}</Text>
              </View>
              <View style={styles.infoBadge}>
                <Text style={styles.infoBadgeLabel}>Total</Text>
                <Text style={styles.infoBadgeValue}>{sem.totalCredits}</Text>
              </View>
            </View>

            <View style={styles.header}>
              <Text style={[styles.headerText, { flex: 3 }]}>Subject</Text>
              <Text style={[styles.headerText, { flex: 1 }]}>Cred</Text>
              <Text style={[styles.headerText, { flex: 1 }]}>Grade</Text>
            </View>

            {sem.subjects.map((item: any, i: number) => (
              <View key={i} style={styles.row}>
                <View style={{ flex: 3 }}>
                  <Text style={styles.subject}>{item.subject}</Text>
                  <Text style={styles.code}>{item.code}</Text>
                </View>
                <Text style={[styles.cell, { flex: 1 }]}>{item.credits}</Text>
                <Text style={[styles.cell, { flex: 1 }]}>{item.grade}</Text>
              </View>
            ))}

            <View style={styles.totalBox}>
              <Text style={styles.totalText}>
                Total: {calculateTotalCredits(sem.subjects)} credits
              </Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No credit data available</Text>
        </View>
      )}

      <View style={styles.finalTotal}>
        <Text style={styles.finalTotalText}>
          Overall Credits: {obtainedCredits}/{maxCredits}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f9fc", padding: 10 },
  centerContent: { justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", color: "#0758af", textAlign: "center", marginBottom: 10 },
  progressContainer: { alignItems: "center", justifyContent: "center", marginBottom: 20 },
  progressText: { position: "absolute", alignItems: "center", justifyContent: "center" },
  semCard: { backgroundColor: "#fff", borderRadius: 12, padding: 10, marginBottom: 15, elevation: 3 },
  semTitle: { fontSize: 18, fontWeight: "bold", color: "#0758af", marginBottom: 6 },
  creditsInfo: { flexDirection: "row", marginBottom: 12, gap: 10 },
  infoBadge: { flex: 1, backgroundColor: "#e1ecff", padding: 8, borderRadius: 8, alignItems: "center" },
  infoBadgeLabel: { fontSize: 12, color: "#666", fontWeight: "500" },
  infoBadgeValue: { fontSize: 16, fontWeight: "bold", color: "#0758af", marginTop: 2 },
  header: { flexDirection: "row", backgroundColor: "#0758af", padding: 8, borderRadius: 8 },
  headerText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 13 },
  row: { flexDirection: "row", backgroundColor: "#fefefe", marginTop: 6, padding: 8, borderRadius: 8, elevation: 1 },
  subject: { fontWeight: "600", color: "#333" },
  code: { color: "#666", fontSize: 12 },
  cell: { textAlign: "center", alignSelf: "center", color: "#222" },
  totalBox: { marginTop: 8, backgroundColor: "#e1ecff", padding: 8, borderRadius: 8, alignItems: "center" },
  totalText: { fontWeight: "bold", color: "#0758af" },
  finalTotal: { marginTop: 15, marginBottom: 20, backgroundColor: "#0758af", padding: 12, borderRadius: 12, alignItems: "center" },
  finalTotalText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  emptyContainer: { justifyContent: "center", alignItems: "center", padding: 40 },
  emptyText: { fontSize: 16, color: "#999", fontStyle: "italic" },
  errorText: { fontSize: 16, color: "#d00", fontWeight: "600" },
  retryText: { fontSize: 14, color: "#666", marginTop: 8 },
});

export default Credits;
