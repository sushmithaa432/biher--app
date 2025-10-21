import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Animated,
} from "react-native";
import LottieView from "lottie-react-native";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";

export default function Home() {
  const [showFocusArea, setShowFocusArea] = useState(true);
  const [minMarks, setMinMarks] = useState(50);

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

  const lowMarkStudents = [
    { name: "Alice Johnson", rollNo: "IT101", marks: 45 },
    { name: "Bob Kumar", rollNo: "IT105", marks: 50 },
    { name: "Cathy Singh", rollNo: "IT112", marks: 48 },
    { name: "David Lee", rollNo: "IT118", marks: 65 },
    { name: "Ethan Paul", rollNo: "IT120", marks: 52 },
  ];

  // Filter students based on minMarks
  const filteredStudents = lowMarkStudents.filter((s) => s.marks <= minMarks);

  // Animation for the height of the list
  const animHeight = useRef(new Animated.Value(filteredStudents.length * 60)).current;

  useEffect(() => {
    Animated.timing(animHeight, {
      toValue: filteredStudents.length * 60,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [minMarks, filteredStudents.length]);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {/* Profile Image */}
      <Image
        source={require("../../assets/faculty.png")}
        style={styles.profileImage}
      />

      {/* Faculty Info */}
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

      <LottieView
        source={require("../../assets/teacher.json")}
        autoPlay
        loop
        style={styles.animation}
      />

      {/* Focus Area */}
      <View style={styles.focusContainer}>
        {/* Toggle Header */}
        <TouchableOpacity
          onPress={() => setShowFocusArea(!showFocusArea)}
          style={styles.focusHeader}
        >
          <Text style={styles.focusTitle}>Focus Area - Low Marks Students</Text>
          <Ionicons
            name={showFocusArea ? "chevron-up-outline" : "chevron-down-outline"}
            size={24}
            color="#D9534F"
          />
        </TouchableOpacity>

        {showFocusArea && (
          <View>
            {/* Slider Filter */}
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>Show students ≤ {minMarks} marks</Text>
              <Slider
                style={{ width: "100%", height: 40 }}
                minimumValue={0}
                maximumValue={100}
                step={1}
                minimumTrackTintColor="#D9534F"
                maximumTrackTintColor="#ccc"
                value={minMarks}
                onValueChange={(value) => setMinMarks(value)}
              />
            </View>

            {/* Animated List */}
            <Animated.View style={{ height: animHeight, overflow: "hidden" }}>
              <FlatList
                data={filteredStudents}
                keyExtractor={(item) => item.rollNo}
                renderItem={({ item }) => (
                  <Animated.View style={styles.studentCard}>
                    <Text style={styles.studentName}>{item.name}</Text>
                    <Text style={styles.studentDetails}>
                      Roll No: {item.rollNo} | Marks: {item.marks}
                    </Text>
                  </Animated.View>
                )}
              />
            </Animated.View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "#E8F4FF",
  },
  profileImage: { width: 180, height: 180, borderRadius: 90, marginBottom: 20 },
  name: { fontSize: 34, fontWeight: "bold", color: "#0056D6", textAlign: "center", marginBottom: 6 },
  role: { fontSize: 24, fontWeight: "600", color: "#333", marginBottom: 4, textAlign: "center" },
  dept: { fontSize: 22, color: "#555", marginBottom: 12, textAlign: "center" },
  contactText: { fontSize: 18, color: "#007bff", marginBottom: 6, textAlign: "center" },
  ratingContainer: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  ratingText: { fontSize: 24, fontWeight: "bold", marginLeft: 8, color: "#333" },
  passText: { fontSize: 22, fontWeight: "600", color: "#007bff", marginVertical: 8, textAlign: "center" },
  animation: { width: 320, height: 320, marginTop: 30 },
  focusContainer: {
    marginTop: 30,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  focusHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  focusTitle: { fontSize: 20, fontWeight: "bold", color: "#D9534F", marginBottom: 10 },
  sliderContainer: { marginBottom: 10 },
  sliderLabel: { fontSize: 16, fontWeight: "500", color: "#333", marginBottom: 5 },
  studentCard: { paddingVertical: 10, borderBottomColor: "#eee", borderBottomWidth: 1 },
  studentName: { fontSize: 18, fontWeight: "600", color: "#333" },
  studentDetails: { fontSize: 16, color: "#555", marginTop: 2 },
});
