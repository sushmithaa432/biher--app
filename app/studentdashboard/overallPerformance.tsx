import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Dimensions, Animated } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { io } from "socket.io-client";
import useApi from "../../scripts/UseApi";

interface OverallProps {
  semesters: { sem: string; cgpa: number }[];
}

const Overall: React.FC<OverallProps> = ({ semesters }) => {
  const [animatedData, setAnimatedData] = useState<number[]>(
    semesters.map(() => 0)
  );
  const [socket, setSocket] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const animatedValues = useRef(
    semesters.map(() => new Animated.Value(0))
  ).current;

  // Pop-in animation for the whole chart
  const popAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io("http://172.29.95.215:5000");
    setSocket(newSocket);

    // Listen for real-time marks updates
    newSocket.on('marksUpdated', (data) => {
      console.log('📊 Marks updated:', data);
      // Trigger re-render to fetch updated marks
      setRefreshKey(prev => prev + 1);
    });

    newSocket.on('marksBulkUpdated', (data) => {
      console.log('📊 Bulk marks updated:', data);
      // Trigger re-render to fetch updated marks
      setRefreshKey(prev => prev + 1);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    // Pop-in animation
    Animated.spring(popAnim, {
      toValue: 1,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();

    // Animate line growth
    const animations = animatedValues.map((anim, index) =>
      Animated.timing(anim, {
        toValue: semesters[index].cgpa,
        duration: 800,
        delay: index * 200,
        useNativeDriver: false,
      })
    );
    Animated.stagger(150, animations).start();

    const listenerIds = animatedValues.map((anim, i) =>
      anim.addListener(({ value }) => {
        setAnimatedData((prev) => {
          const newData = [...prev];
          newData[i] = parseFloat(value.toFixed(2));
          return newData;
        });
      })
    );

    return () => {
      animatedValues.forEach((anim, i) => anim.removeListener(listenerIds[i]));
    };
  }, [semesters, refreshKey]);

  const chartWidth = Dimensions.get("window").width - 100; // more horizontal space
  const chartHeight = 280; // smaller height for compact look

  return (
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

      <LineChart
        data={{
          labels: semesters.map((s) => s.sem.split(" ")[1]),
          datasets: [{ data: animatedData }],
        }}
        width={chartWidth}
        height={chartHeight}
        yAxisSuffix=""
        yAxisInterval={1}
        chartConfig={{
          backgroundColor: "transparent",
          backgroundGradientFrom: "transparent",
          backgroundGradientTo: "transparent",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0, 102, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          style: { borderRadius: 0 },
          propsForDots: {
            r: "5",
            strokeWidth: "2",
            stroke: "#1976d2",
            fill: "#fff",
          },
        }}
        bezier
        style={{ marginVertical: 8, alignSelf: "center" }}
      />

      <View style={styles.stats}>
        <Text style={styles.statText}>
          Average CGPA:{" "}
          {(
            semesters.reduce((sum, s) => sum + s.cgpa, 0) / semesters.length
          ).toFixed(2)}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#0758af",
  },
  stats: {
    marginTop: 12,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  statText: { fontSize: 18, fontWeight: "600", color: "#0758af" },
});

export default Overall;
