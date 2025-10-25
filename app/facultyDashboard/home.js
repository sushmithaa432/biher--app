import React, { useState, useEffect } from "react";
import { ScrollView, Text, Image, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LottieView from "lottie-react-native";
import teacherAnimation from "../../assets/teacher.json";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const faculty = {
    name: "Dr. S. Siva",
    role: "Associate Professor",
    department: "Department of Information Technology",
    email: "ramesh.kumar@biher.edu.in",
    phone: "+91 98765 43210",
    rating: 4.7,
  };

  const [overallPassPercentage, setOverallPassPercentage] = useState(0);
  const [overallAvgMarks, setOverallAvgMarks] = useState(0);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const storedData = await AsyncStorage.getItem("facultySubjects");
        if (storedData) {
          const summary = JSON.parse(storedData); 
          const subjects = Object.values(summary);

          // Calculate Overall Pass %
          const percentages = subjects.map(s => s.passPercentage ?? 0);
          if (percentages.length > 0) {
            const avgPass = percentages.reduce((a, b) => a + b, 0) / percentages.length;
            setOverallPassPercentage(Math.round(avgPass));
          }

          // Calculate Overall Average Marks
          const avgMarksArr = subjects.map(s => s.averageMarks ?? 0);
          if (avgMarksArr.length > 0) {
            const avgMarks = avgMarksArr.reduce((a, b) => a + b, 0) / avgMarksArr.length;
            setOverallAvgMarks(Math.round(avgMarks));
          }
        }
      } catch (error) {
        console.log("Error loading marks summary:", error);
      }
    };
    fetchSummary();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Image source={require("../../assets/faculty.png")} style={styles.profileImage} />

      <Text style={styles.name}>{faculty.name}</Text>
      <Text style={styles.role}>{faculty.role}</Text>
      <Text style={styles.dept}>{faculty.department}</Text>

      <Text style={styles.contactText}>
        <Ionicons name="mail-outline" size={20} /> {faculty.email}
      </Text>
      <Text style={styles.contactText}>
        <Ionicons name="call-outline" size={20} /> {faculty.phone}
      </Text>

      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={28} color="#FFD700" />
        <Text style={styles.ratingText}>{faculty.rating}</Text>
      </View>

      <Text style={styles.passText}>
        Overall Pass Percentage: {overallPassPercentage}%
      </Text>
      <Text style={styles.passText}>
        Overall Average Marks: {overallAvgMarks}%
      </Text>

      <LottieView
        source={teacherAnimation}
        autoPlay
        loop
        style={{ width: 320, height: 320 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { 
    flexGrow: 1, 
    alignItems: "center", 
    paddingVertical: 40, 
    paddingHorizontal: 20, 
    backgroundColor: "#E8F4FF" 
  },
  profileImage: { width: 180, height: 180, borderRadius: 90, marginBottom: 20 },
  name: { fontSize: 34, fontWeight: "bold", color: "#0056D6", textAlign: "center", marginBottom: 6 },
  role: { fontSize: 24, fontWeight: "600", color: "#333", marginBottom: 4, textAlign: "center" },
  dept: { fontSize: 22, color: "#555", marginBottom: 12, textAlign: "center" },
  contactText: { fontSize: 18, color: "#007bff", marginBottom: 6, textAlign: "center" },
  ratingContainer: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  ratingText: { fontSize: 24, fontWeight: "bold", marginLeft: 8, color: "#333" },
  passText: { fontSize: 22, fontWeight: "600", color: "#007bff", marginVertical: 8, textAlign: "center" },
});
