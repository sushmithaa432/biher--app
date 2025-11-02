import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState, useEffect } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import useApi from "../../scripts/UseApi";

interface Student {
  id: string;
  name: string;
  rollNo: string;
}

const SUBJECTS = ["Digital Image Processing", "Machine Learning", "Road Safety", "Block Chain Technology"];
const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = 730;

// Function to generate roll numbers
const generateRollNo = (subject: string, index: number) => {
  const prefixMap: Record<string, string> = {
    Mathematics: "IT",
    Physics: "PH",
    Chemistry: "CH",
  };
  const prefix = prefixMap[subject] || "XX";
  return `U22${prefix}${String(index + 1).padStart(3, "0")}`;
};

const allStudents: Record<string, Student[]> = Object.fromEntries(
  SUBJECTS.map((subject) => [
    subject,
    Array.from({ length: 50 }, (_, i) => ({
      id: `${subject}-S${i + 1}`,
      name: `Student ${i + 1}`,
      rollNo: generateRollNo(subject, i),
    })),
  ])
);

const statusColors: Record<"Included" | "Excluded", string> = {
  Included: "#16a34a",
  Excluded: "#ef4444",
};

export default function Announcements() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
  const [studentStatuses, setStudentStatuses] = useState<Record<string, "Included" | "Excluded">>(
    Object.fromEntries(allStudents[SUBJECTS[0]].map((s) => [s.id, "Excluded"]))
  );

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(SCREEN_WIDTH)).current;
  const [allSelected, setAllSelected] = useState(false);
  const api = useApi();

  // Initialize animated values for ALL students across ALL subjects
  const studentAnimValues = useRef(
    Object.fromEntries(
      SUBJECTS.flatMap(subject => 
        allStudents[subject].map((s) => [s.id, new Animated.Value(0)])
      )
    )
  ).current;

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: SCREEN_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const toggleStatus = (studentId: string) => {
    const current = studentStatuses[studentId];
    const newStatus = current === "Included" ? "Excluded" : "Included";
    setStudentStatuses({
      ...studentStatuses,
      [studentId]: newStatus,
    });

    Animated.timing(studentAnimValues[studentId], {
      toValue: newStatus === "Included" ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handleSubjectChange = (subject: string) => {
    setSelectedSubject(subject);
    const newStatuses = Object.fromEntries(
      allStudents[subject].map((s) => [s.id, studentStatuses[s.id] || "Excluded"])
    );
    setStudentStatuses({ ...studentStatuses, ...newStatuses });
    setAllSelected(Object.values(newStatuses).every((status) => status === "Included"));
  };

  const toggleSelectAll = () => {
    const newStatus: "Included" | "Excluded" = allSelected ? "Excluded" : "Included";
    const updated = Object.fromEntries(
      allStudents[selectedSubject].map((s) => [s.id, newStatus])
    ) as Record<string, "Included" | "Excluded">;
    setStudentStatuses({ ...studentStatuses, ...updated });
    setAllSelected(!allSelected);

    allStudents[selectedSubject].forEach((s) => {
      Animated.timing(studentAnimValues[s.id], {
        toValue: newStatus === "Included" ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    });
  };

  const confirmSelection = () => {
    closeSidebar();
  };

  const sendAnnouncement = async () => {
    if (!title || !message) {
      Alert.alert("Please fill title and message");
      return;
    }
    const includedStudents = allStudents[selectedSubject].filter(
      (s) => studentStatuses[s.id] === "Included"
    );
    
    console.log('📢 Sending announcement:', {
      title,
      subject: selectedSubject,
      includedCount: includedStudents.length,
      semester: 4,
      department: "Computer Science"
    });
    
    try {
      // Send announcement without specific recipients - will go to all students in semester/department
      const res = await api.createAnnouncement({
        title,
        message,
        subject: selectedSubject,
        recipients: [], // Empty array - announcement goes to all matching students
        semester: 4, // All students are in semester 4
        department: "Computer Science", // All students are in CS
        isUrgent: false,
      });
      if (!res.error) {
        Alert.alert(`Announcement sent successfully ✅`);
        console.log('✅ Announcement created successfully:', res);
        setTitle("");
        setMessage("");
        const resetStatuses = Object.fromEntries(
          allStudents[selectedSubject].map((s) => [s.id, "Excluded" as const])
        );
        setStudentStatuses({ ...studentStatuses, ...resetStatuses });
        setAllSelected(false);

        allStudents[selectedSubject].forEach((s) => {
          studentAnimValues[s.id]?.setValue(0);
        });
      } else {
        Alert.alert("Failed to send announcement");
      }
    } catch (error) {
      Alert.alert("Error sending announcement");
    }
  };

  const currentStudents = allStudents[selectedSubject];
  const selectedCount = Object.values(studentStatuses).filter((s) => s === "Included").length;
  const excludedCount = currentStudents.length - selectedCount;

  return (
    <View style={styles.container}>
      {/* Main screen is fixed, not scrollable */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
        <Ionicons
          name="megaphone-outline"
          size={28}
          color="#004aad"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.header}>Create Announcement</Text>
      </View>

      <Text style={styles.label}>Select Subject</Text>
      <View style={{ flexDirection: "row", marginVertical: 5 }}>
        {SUBJECTS.map((subj) => (
          <TouchableOpacity
            key={subj}
            style={[
              styles.subjectButton,
              subj === selectedSubject && { backgroundColor: "#007bff" },
            ]}
            onPress={() => handleSubjectChange(subj)}
          >
            <Text style={{ color: subj === selectedSubject ? "#fff" : "#000" }}>{subj}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Message</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Enter message"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      <TouchableOpacity style={styles.selectButton} onPress={openSidebar}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          {selectedCount > 0 ? `${selectedCount} Students Selected` : "Select Students"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sendButton} onPress={sendAnnouncement}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Send Announcement</Text>
      </TouchableOpacity>

      {/* Sidebar */}
      {isSidebarOpen && (
        <Animated.View
          style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
        >
          <Text style={styles.sidebarHeader}>Select Students ({selectedSubject})</Text>

          <TouchableOpacity style={styles.selectAllBtnModern} onPress={toggleSelectAll}>
            <Ionicons
              name={allSelected ? "close-circle-outline" : "checkmark-circle-outline"}
              size={20}
              color="#fff"
              style={{ marginRight: 5 }}
            />
            <Text style={{ color: "#fff", fontWeight: "600" }}>
              {allSelected ? "Unselect All" : "Select All"}
            </Text>
          </TouchableOpacity>

          {/* Scrollable student list */}
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }}>
            {currentStudents.map((s, idx) => {
              // Ensure animated value exists for this student
              if (!studentAnimValues[s.id]) {
                studentAnimValues[s.id] = new Animated.Value(0);
              }
              
              const bgColor = studentAnimValues[s.id].interpolate({
                inputRange: [0, 1],
                outputRange: ["#f8faff", "#dcfce7"],
              });
              const borderColor = studentAnimValues[s.id].interpolate({
                inputRange: [0, 1],
                outputRange: [statusColors["Excluded"], statusColors["Included"]],
              });

              return (
                <Animated.View
                  key={s.id}
                  style={[styles.studentItem, { backgroundColor: bgColor, borderLeftColor: borderColor }]}
                >
                  <TouchableOpacity
                    style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}
                    onPress={() => toggleStatus(s.id)}
                  >
                    <Text>{`#${idx + 1} ${s.name} (${s.rollNo})`}</Text>
                    <Text
                      style={{
                        color:
                          studentStatuses[s.id] === "Included"
                            ? statusColors["Included"]
                            : statusColors["Excluded"],
                        fontWeight: "600",
                      }}
                    >
                      {studentStatuses[s.id]}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </ScrollView>

          {/* Fixed bottom bar */}
          <View style={styles.bottomBar}>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#ef4444" }}>
              Excluded: {excludedCount}
            </Text>
            <TouchableOpacity style={styles.tickButton} onPress={confirmSelection}>
              <Ionicons name="checkmark-outline" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}

      {isSidebarOpen && <TouchableOpacity style={styles.overlay} onPress={closeSidebar} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 30, paddingTop: 30, backgroundColor: "#f2f6ff" },
  header: { fontSize: 20, fontWeight: "bold", color: "#004aad" },
  label: { fontWeight: "bold", marginTop: 10, color: "#003580" },
  input: {
    borderWidth: 1,
    borderColor: "#aac4ff",
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#fff",
    marginTop: 5,
  },
  selectButton: {
    backgroundColor: "#007bff",
    padding: 12,
    marginTop: 15,
    alignItems: "center",
    borderRadius: 6,
  },
  sendButton: {
    backgroundColor: "#16a34a",
    padding: 12,
    marginTop: 10,
    alignItems: "center",
    borderRadius: 6,
  },
  subjectButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#007bff",
    marginRight: 8,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 500,
    height: SCREEN_HEIGHT,
    backgroundColor: "#fff",
    padding: 10,
    zIndex: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  sidebarHeader: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 10,
    color: "#004aad",
  },
  selectAllBtnModern: {
    flexDirection: "row",
    backgroundColor: "#007bff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  studentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderLeftWidth: 5,
    borderRadius: 5,
    marginBottom: 5,
  },
  bottomBar: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  tickButton: {
    backgroundColor: "#16a34a",
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },
});
