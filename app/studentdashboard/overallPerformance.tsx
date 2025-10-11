import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

interface OverallProps {
  semesters: any[];
}

const Overall: React.FC<OverallProps> = ({ semesters }) => {
  const cgpaData = semesters.map((s) => s.cgpa.toFixed(2));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Overall Performance</Text>

      <LineChart
        data={{
          labels: semesters.map((s) => s.sem.split(" ")[1]),
          datasets: [{ data: cgpaData.map((c) => parseFloat(c)) }],
        }}
        width={Dimensions.get("window").width - 30}
        height={220}
        yAxisSuffix=""
        yAxisInterval={1}
        chartConfig={{
          backgroundColor: "#e0f0ff",
          backgroundGradientFrom: "#bbdefb",
          backgroundGradientTo: "#90caf9",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0, 102, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          style: { borderRadius: 10 },
          propsForDots: {
            r: "5",
            strokeWidth: "2",
            stroke: "#1976d2",
          },
        }}
        bezier
        style={styles.chart}
      />

      <View style={styles.stats}>
        <Text style={styles.statText}>
          Average CGPA:{" "}
          {(
            semesters.reduce((sum, s) => sum + s.cgpa, 0) / semesters.length
          ).toFixed(2)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f9f9f9" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  chart: { borderRadius: 10 },
  stats: { marginTop: 20, alignItems: "center" },
  statText: { fontSize: 16, fontWeight: "600" },
});

export default Overall;
