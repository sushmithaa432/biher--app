import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LottieView from "lottie-react-native";

export default function FacultyHome() {
  const faculty = {
    name: "Dr. John Smith",
    role: "Assistant Professor",
    department: "Department of Information Technology",
    rating: 4.6,
    totalReviews: 58,
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header / Faculty Info */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/faculty.png")} // replace with actual image
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.nameText}>{faculty.name}</Text>
          <Text style={styles.roleText}>{faculty.role}</Text>
          <Text style={styles.deptText}>{faculty.department}</Text>

          {/* Rating Row */}
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= Math.floor(faculty.rating) ? "star" : "star-outline"}
                size={20}
                color="#FFD700"
              />
            ))}
            <Text style={styles.ratingText}>
              {faculty.rating.toFixed(1)} ({faculty.totalReviews})
            </Text>
          </View>
        </View>
      </View>

      {/* Animation */}
      <View style={styles.animationContainer}>
        <LottieView
          source={require("../../assets/teacher.json")}
          autoPlay
          loop
          style={{ width: 250, height: 250 }}
        />
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.card}>
          <Ionicons name="book-outline" size={32} color="#007AFF" />
          <Text style={styles.cardTitle}>Subjects</Text>
          <Text style={styles.cardValue}>3</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="people-outline" size={32} color="#007AFF" />
          <Text style={styles.cardTitle}>Students</Text>
          <Text style={styles.cardValue}>120</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="calendar-outline" size={32} color="#007AFF" />
          <Text style={styles.cardTitle}>Classes</Text>
          <Text style={styles.cardValue}>6</Text>
        </View>
      </View>

      {/* Announcements Section */}
      <View style={styles.announcementSection}>
        <Text style={styles.sectionTitle}>Announcements</Text>

        <View style={styles.announcementCard}>
          <Text style={styles.announcementTitle}>Internal Test - II</Text>
          <Text style={styles.announcementDesc}>
            Scheduled for 18th October 2025. Submit your question papers by 15th October.
          </Text>
        </View>

        <View style={styles.announcementCard}>
          <Text style={styles.announcementTitle}>Project Reviews</Text>
          <Text style={styles.announcementDesc}>
            Final year project reviews start next week. Check your review panel details.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007AFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 20,
    backgroundColor: "#fff",
  },
  nameText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  roleText: {
    color: "#EAF2FF",
    fontSize: 16,
    marginTop: 3,
  },
  deptText: {
    color: "#EAF2FF",
    fontSize: 15,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  ratingText: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 15,
  },
  animationContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 25,
    marginHorizontal: 5,
    alignItems: "center",
    elevation: 4,
  },
  cardTitle: {
    fontSize: 15,
    color: "#666",
    marginTop: 5,
  },
  cardValue: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#007AFF",
    marginTop: 3,
  },
  announcementSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  announcementCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
  },
  announcementTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 5,
  },
  announcementDesc: {
    fontSize: 15,
    color: "#555",
  },
});
