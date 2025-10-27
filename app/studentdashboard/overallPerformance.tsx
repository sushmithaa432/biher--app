import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, Animated, Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-chart-kit";
import useApi from "../../scripts/UseApi";

const Overall: React.FC = () => {
  const { getMarksStats, getAllMarks, loading, error } = useApi();
  const [stats, setStats] = useState({
    avgCGPA: 0,
    avgMarks: 0,
    highestMarks: 0,
    lowestMarks: 0,
    totalSubjects: 0,
    passedSubjects: 0,
  });
  const [semesterTrend, setSemesterTrend] = useState<any[]>([]);
  const [localLoading, setLocalLoading] = useState(true);
  const popAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetchPerformanceData();
    startAnimation();
  }, []);

  const startAnimation = () => {
    Animated.spring(popAnim, {
      toValue: 1,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const fetchPerformanceData = async () => {
    try {
      setLocalLoading(true);
      
      const { data: allMarksData, error: marksError } = await getAllMarks();
      
      if (marksError) {
        Alert.alert("Error", marksError);
        setLocalLoading(false);
        return;
      }

      if (allMarksData && Array.isArray(allMarksData)) {
        let totalMarks = 0;
        let highestMarks = 0;
        let lowestMarks = 100;
        let passedCount = 0;
        const semesterData: any = {};

        allMarksData.forEach((mark: any) => {
          const finalMarks = mark.Final || 0;
          totalMarks += finalMarks;
          highestMarks = Math.max(highestMarks, finalMarks);
          lowestMarks = Math.min(lowestMarks, finalMarks);

          if (finalMarks >= 40) {
            passedCount++;
          }

          // Aggregate by semester
          if (!semesterData[mark.semester]) {
            semesterData[mark.semester] = { marks: [], count: 0 };
          }
          semesterData[mark.semester].marks.push(finalMarks);
          semesterData[mark.semester].count++;
        });

        const totalSubjects = allMarksData.length;
        const avgMarks = totalSubjects > 0 ? Math.round(totalMarks / totalSubjects) : 0;
        const avgCGPA = (avgMarks / 20).toFixed(2); // Assuming 100 marks = 10 CGPA

        // Build semester trend
        const trend = Object.entries(semesterData)
          .map(([sem, data]: [string, any]) => ({
            semester: `S${sem}`,
            avgMarks: Math.round(data.marks.reduce((a: number, b: number) => a + b) / data.count),
          }))
          .sort((a, b) => parseInt(a.semester.substring(1)) - parseInt(b.semester.substring(1)));

        setSemesterTrend(trend);
        setStats({
          avgCGPA: parseFloat(avgCGPA),
          avgMarks,
          highestMarks,
          lowestMarks,
          totalSubjects,
          passedSubjects: passedCount,
        });
      }
      setLocalLoading(false);
    } catch (err) {
      console.error("Error fetching performance:", err);
      Alert.alert("Error", "Failed to load performance data");
      setLocalLoading(false);
    }
  };

  const chartWidth = Dimensions.get("window").width - 40;
  const chartHeight = 250;

  if (localLoading || loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
        <Text style={{ marginTop: 10, color: "#666" }}>Loading performance...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.retryText}>Failed to load performance data</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Animated.View
        style={{
          transform: [
            {
              scale: popAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.85, 1],
              }),
            },
            {
              translateY: popAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0],
              }),
            },
          ],
        }}
      >
        <Text style={styles.title}>Overall Performance</Text>

        {/* Statistics Cards */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="trending-up" size={20} color="#0758af" />
            <Text style={styles.statBoxLabel}>Avg CGPA</Text>
            <Text style={styles.statBoxValue}>{stats.avgCGPA}</Text>
          </View>
          
          <View style={styles.statBox}>
            <Ionicons name="checkmark-circle" size={20} color="#27ae60" />
            <Text style={styles.statBoxLabel}>Passed</Text>
            <Text style={styles.statBoxValue}>{stats.passedSubjects}/{stats.totalSubjects}</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons name="star" size={20} color="#f1c40f" />
            <Text style={styles.statBoxLabel}>Avg Marks</Text>
            <Text style={styles.statBoxValue}>{stats.avgMarks}</Text>
          </View>
        </View>

        {/* Marks Range */}
        <View style={styles.rangeCard}>
          <Text style={styles.rangeTitle}>Marks Range</Text>
          <View style={styles.rangeInfo}>
            <View style={styles.rangeItem}>
              <Text style={styles.rangeLabel}>Highest</Text>
              <Text style={[styles.rangeValue, { color: "#27ae60" }]}>{stats.highestMarks}</Text>
            </View>
            <View style={styles.rangeDivider} />
            <View style={styles.rangeItem}>
              <Text style={styles.rangeLabel}>Average</Text>
              <Text style={[styles.rangeValue, { color: "#0758af" }]}>{stats.avgMarks}</Text>
            </View>
            <View style={styles.rangeDivider} />
            <View style={styles.rangeItem}>
              <Text style={styles.rangeLabel}>Lowest</Text>
              <Text style={[styles.rangeValue, { color: "#e74c3c" }]}>{stats.lowestMarks}</Text>
            </View>
          </View>
        </View>

        {/* Semester Trend Chart */}
        {semesterTrend.length > 0 && (
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Semester-wise Performance</Text>
            <BarChart
              data={{
                labels: semesterTrend.map(s => s.semester),
                datasets: [
                  {
                    data: semesterTrend.map(s => s.avgMarks),
                  },
                ],
              }}
              width={chartWidth}
              height={chartHeight}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={{
                backgroundColor: "#fff",
                backgroundGradientFrom: "#fff",
                backgroundGradientTo: "#fff",
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(7, 88, 175, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: {
                  borderRadius: 8,
                },
                barPercentage: 0.7,
              }}
              style={styles.chart}
            />
          </View>
        )}

        {/* Performance Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Performance Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Subjects</Text>
            <Text style={styles.summaryValue}>{stats.totalSubjects}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Pass Rate</Text>
            <Text style={styles.summaryValue}>
              {stats.totalSubjects > 0 ? Math.round((stats.passedSubjects / stats.totalSubjects) * 100) : 0}%
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Current CGPA</Text>
            <Text style={styles.summaryValue}>{stats.avgCGPA}/4.0</Text>
          </View>
        </View>

        {/* Performance Tips */}
        <View style={styles.tipsCard}>
          <Ionicons name="bulb" size={24} color="#f1c40f" />
          <Text style={styles.tipsTitle}>Performance Tips</Text>
          <Text style={styles.tipsText}>
            {stats.avgCGPA >= 3.5
              ? "Excellent performance! Keep maintaining this consistency."
              : stats.avgCGPA >= 3.0
              ? "Good work! Focus on improving in weak areas."
              : "Put more effort into your studies for better results."}
          </Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f9fc",
    padding: 16,
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#0758af",
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    elevation: 2,
  },
  statBoxLabel: {
    fontSize: 11,
    color: "#666",
    marginTop: 6,
    fontWeight: "500",
  },
  statBoxValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0758af",
    marginTop: 4,
  },
  rangeCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  rangeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0758af",
    marginBottom: 12,
  },
  rangeInfo: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  rangeItem: {
    alignItems: "center",
  },
  rangeLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  rangeValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  rangeDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#eee",
  },
  chartContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0758af",
    marginBottom: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 8,
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0758af",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  summaryLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 14,
    color: "#0758af",
    fontWeight: "bold",
  },
  tipsCard: {
    backgroundColor: "#fffbf0",
    borderLeftWidth: 4,
    borderLeftColor: "#f1c40f",
    borderRadius: 8,
    padding: 14,
    marginBottom: 20,
    flexDirection: "row",
    gap: 12,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2d3436",
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 12,
    color: "#7f8c8d",
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    color: "#e74c3c",
    fontWeight: "600",
  },
  retryText: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
});

export default Overall;
