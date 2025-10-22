import React from "react";
import { ScrollView, Text, Image, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Lottie from "lottie-react";
import teacherAnimation from "../../assets/teacher.json";

export default function Home() {
  const faculty = {
    name: "Dr. S. Siva",
    role: "Associate Professor",
    department: "Department of Information Technology",
    email: "ramesh.kumar@biher.edu.in",
    phone: "+91 98765 43210",
    rating: 4.7,
    studentPassPercentage: 92,
    averagePassMark: 78,
  };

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
        Student Pass Percentage: {faculty.studentPassPercentage}%
      </Text>
      <Text style={styles.passText}>
        Average Pass Mark: {faculty.averagePassMark}%
      </Text>

      <View style={{ width: 320, height: 320 }}>
        <Lottie animationData={teacherAnimation} loop={true} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, alignItems: "center", paddingVertical: 40, paddingHorizontal: 20, backgroundColor: "#E8F4FF" },
  profileImage: { width: 180, height: 180, borderRadius: 90, marginBottom: 20 },
  name: { fontSize: 34, fontWeight: "bold", color: "#0056D6", textAlign: "center", marginBottom: 6 },
  role: { fontSize: 24, fontWeight: "600", color: "#333", marginBottom: 4, textAlign: "center" },
  dept: { fontSize: 22, color: "#555", marginBottom: 12, textAlign: "center" },
  contactText: { fontSize: 18, color: "#007bff", marginBottom: 6, textAlign: "center" },
  ratingContainer: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  ratingText: { fontSize: 24, fontWeight: "bold", marginLeft: 8, color: "#333" },
  passText: { fontSize: 22, fontWeight: "600", color: "#007bff", marginVertical: 8, textAlign: "center" },
});
