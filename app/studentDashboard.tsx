// app/StudentDashboard.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image,
  Alert,
  ScrollView,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const sidebarWidth = 250;
const screenWidth = Dimensions.get("window").width;

type SidebarOption =
  | "Home"
  | "Semester"
  | "Credits"
  | "Overall"
  | "Backlogs"
  | "Announcements"
  | "TimeTable"
  | "StudyMaterials"
  | "Goals"
  | "Feedback";

// Dummy data
const studentInfo = { name: "Jane Doe", rollNo: "BT2025101", department: "IT" };
const facultyProfiles = [
  { id: 1, name: "Dr. Dhoomkedu", pic: require("../assets/faculty1.jpeg") },
  { id: 2, name: "Stonks", pic: require("../assets/faculty2.jpeg") },
  { id: 3, name: "Tasakaru", pic: require("../assets/faculty3.png") },
  { id: 4, name: "Hartham", pic: require("../assets/faculty4.webp") },
  { id: 5, name: "Koike", pic: require("../assets/faculty5.jpeg") },
];
const announcementsData = [
  { faculty: "Dr. Smith", message: "Internal Exam starts next week", date: "21-09-2025" },
  { faculty: "Prof. Johnson", message: "Project submission deadline extended", date: "20-09-2025" },
  { faculty: "Dr. Kumar", message: "Workshop on AI scheduled", date: "22-09-2025" },
];
const timeTable = {
  Mon: ["Maths", "Physics", "IT", "English", "Elective"],
  Tue: ["Chemistry", "Maths", "Physics", "Lab", "English"],
  Wed: ["IT", "Chemistry", "Maths", "Physics", "Elective"],
  Thu: ["English", "IT", "Lab", "Physics", "Maths"],
  Fri: ["Elective", "Chemistry", "English", "IT", "Lab"],
};

// Generate dummy semesters & subjects
const semesters = Array.from({ length: 8 }, (_, semIdx) => {
  const subjects = Array.from({ length: 5 }, (_, subjIdx) => {
    const ca1 = Math.floor(Math.random() * 21);
    const ca2 = Math.floor(Math.random() * 21);
    const ca3 = Math.floor(Math.random() * 21);
    const assignment = Math.floor(Math.random() * 11);
    const internal = ca1 + ca2 + ca3 + assignment;
    const semMarks = Math.floor(Math.random() * 101);
    const credits = 4;
    const grade =
      semMarks >= 90 ? "A+" :
      semMarks >= 80 ? "A" :
      semMarks >= 70 ? "B+" :
      semMarks >= 60 ? "B" :
      semMarks >= 50 ? "C" : "F";
    return { name: `Subject ${subjIdx + 1}`, ca1, ca2, ca3, assignment, internal, semMarks, credits, grade, backlog: semMarks < 50 };
  });
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
  const obtainedCredits = subjects.reduce((sum, s) => sum + (s.semMarks >= 50 ? s.credits : 0), 0);
  const backlogs = subjects.filter(s => s.backlog).map(s => s.name);
  const cgpa = subjects.reduce((sum, s) => sum + s.semMarks / 20, 0) / subjects.length;
  return { sem: `Semester ${semIdx + 1}`, subjects, totalCredits, obtainedCredits, backlogs, cgpa };
});

export default function StudentDashboard() {
  const router = useRouter();

  // Sidebar
  const [sidebarOption, setSidebarOption] = useState<SidebarOption>("Home");
  const [expanded, setExpanded] = useState(false);
  const [selectedSem, setSelectedSem] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-sidebarWidth)).current;

  // Goals
  const [goals, setGoals] = useState<string[]>([]);
  const [newGoal, setNewGoal] = useState("");

  // Feedback
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackVisible, setFeedbackVisible] = useState(false);

  // Study Materials
  const [studyMaterials, setStudyMaterials] = useState<{ [subject: string]: { unit: string; file: string }[] }>({});
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  // Load study materials from AsyncStorage
  useEffect(() => {
    const loadMaterials = async () => {
      const data = await AsyncStorage.getItem("studyMaterials");
      if (data) setStudyMaterials(JSON.parse(data));
    };
    loadMaterials();
  }, []);

  const overallCGPA = semesters.map(s => s.cgpa);
  const totalCredits = semesters.reduce((sum, s) => sum + s.totalCredits, 0);
  const obtainedCredits = semesters.reduce((sum, s) => sum + s.obtainedCredits, 0);

  const allBacklogs = semesters
    .map(s => ({ sem: s.sem, subjects: s.subjects.filter(sub => sub.backlog) }))
    .filter(s => s.subjects.length > 0);

  // Sidebar animation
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
      toValue: -sidebarWidth,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const handleOptionPress = (option: SidebarOption) => {
    setSidebarOption(option);
    setSelectedSubject(null);
    if (option !== "Semester") setSelectedSem(null);
    closeSidebar();
  };

  // Logout integration
  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      Alert.alert("Success", "Logged out successfully");
      router.replace("/"); // navigate to login/home page
    } catch (e) {
      console.log("Logout error:", e);
      Alert.alert("Error", "Failed to logout");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn}>
          <Text style={{ fontSize: 22, color: "#fff" }}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bharath Institute of Higher Education and Research</Text>
      </View>

      {/* Sidebar overlay */}
      {isSidebarOpen && <TouchableWithoutFeedback onPress={closeSidebar}><View style={styles.overlay} /></TouchableWithoutFeedback>}

      {/* Sidebar */}
      <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
        <ScrollView>
          <Image source={{ uri: "https://i.ibb.co/4pDNDk1/college-logo.png" }} style={{ width: 80, height: 80, alignSelf: "center", marginBottom: 10 }} />
          <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>Menu</Text>

          {/* Home */}
          <TouchableOpacity style={styles.sidebarBtn} onPress={() => handleOptionPress("Home")}>
            <Text style={[styles.sidebarBtnText, sidebarOption === "Home" && styles.sidebarBtnActiveText]}>Home</Text>
          </TouchableOpacity>

          {/* Semester submenu */}
          <TouchableOpacity style={styles.sidebarBtn} onPress={() => setExpanded(!expanded)}>
            <Text style={styles.sidebarBtnText}>Semester {expanded ? "▼" : "▶"}</Text>
          </TouchableOpacity>
          {expanded && semesters.map((s, i) => (
            <TouchableOpacity key={i} style={{ marginLeft: 20, paddingVertical: 4 }} onPress={() => { setSelectedSem(i); handleOptionPress("Semester"); }}>
              <Text style={styles.semTitle}>{s.sem}</Text>
            </TouchableOpacity>
          ))}

          {/* Other options */}
          {(["Credits","Overall","Backlogs","Announcements","TimeTable","StudyMaterials","Goals","Feedback"] as SidebarOption[]).map(opt => (
            <TouchableOpacity key={opt} style={styles.sidebarBtn} onPress={() => handleOptionPress(opt)}>
              <Text style={[styles.sidebarBtnText, sidebarOption === opt && styles.sidebarBtnActiveText]}>
                {opt === "StudyMaterials" ? "Study Materials" : opt}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Logout */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>
        {sidebarOption === "Home" && <Text style={styles.dashboardTitle}>🏠 Welcome, {studentInfo.name}</Text>}

        {sidebarOption === "Semester" && selectedSem !== null && (
          <>
            <Text style={styles.dashboardTitle}>{semesters[selectedSem].sem}</Text>
            {semesters[selectedSem].subjects.map((subj, idx) => (
              <View key={idx} style={styles.subjectCard}>
                <Text style={{ fontWeight: "bold" }}>{subj.name}</Text>
                <Text>CA1: {subj.ca1}, CA2: {subj.ca2}, CA3: {subj.ca3}, Assignment: {subj.assignment}</Text>
                <Text>Internal: {subj.internal}, Marks: {subj.semMarks}, Grade: {subj.grade}</Text>
              </View>
            ))}
          </>
        )}

        {sidebarOption === "Credits" && semesters.map((s, idx) => (
          <View key={idx} style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>{s.sem}</Text>
            {s.subjects.map((subj, i) => (
              <Text key={i} style={{ marginLeft: 10 }}>{subj.name}: {subj.semMarks >= 50 ? subj.credits : 0} / {subj.credits} Credits</Text>
            ))}
            <Text style={{ fontWeight: "bold", marginLeft: 10 }}>Semester Obtained: {s.obtainedCredits}/{s.totalCredits}</Text>
          </View>
        ))}

        {sidebarOption === "Overall" && (
          <LineChart
            data={{ labels: semesters.map(s => s.sem), datasets: [{ data: overallCGPA }] }}
            width={screenWidth}
            height={250}
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(0,123,255,${opacity})`,
            }}
            style={{ marginVertical: 8, borderRadius: 12 }}
          />
        )}

        {sidebarOption === "Backlogs" && (
          <>
            {allBacklogs.length === 0 ? (
              <Text style={{ color: "green", fontWeight: "bold", fontSize: 16 }}>No Backlogs!</Text>
            ) : (
              allBacklogs.map((s, idx) => (
                <View key={idx} style={{ marginBottom: 10 }}>
                  <Text style={{ fontWeight: "bold", fontSize: 16 }}>{s.sem}</Text>
                  {s.subjects.map((sub, i) => (
                    <Text key={i} style={{ color: "red", marginLeft: 10 }}>{sub.name} (Marks: {sub.semMarks})</Text>
                  ))}
                </View>
              ))
            )}
          </>
        )}

        {sidebarOption === "Announcements" && announcementsData.map((a, i) => (
          <View key={i} style={{ backgroundColor: "#e0f7fa", marginVertical: 5, padding: 8, borderRadius: 6 }}>
            <Text style={{ fontWeight: "bold" }}>{a.faculty}</Text>
            <Text>{a.message}</Text>
            <Text style={{ fontSize: 12 }}>{a.date}</Text>
          </View>
        ))}

        {sidebarOption === "TimeTable" && Object.keys(timeTable).map(day => (
          <View key={day} style={{ marginBottom: 8 }}>
            <Text style={{ fontWeight: "bold" }}>{day}</Text>
            {timeTable[day as keyof typeof timeTable].map((subj, i) => <Text key={i} style={{ marginLeft: 10 }}>{subj}</Text>)}
          </View>
        ))}

        {sidebarOption === "StudyMaterials" && (
          <>
            <Text style={styles.dashboardTitle}>Study Materials</Text>
            {Object.keys(studyMaterials).length === 0 ? (
              <Text>No materials available</Text>
            ) : (
              Object.keys(studyMaterials).map((subject, idx) => (
                <TouchableOpacity key={idx} style={styles.subjectCard} onPress={() => setSelectedSubject(subject)}>
                  <Text style={{ fontWeight: "bold" }}>{subject}</Text>
                </TouchableOpacity>
              ))
            )}

            {selectedSubject && studyMaterials[selectedSubject] && (
              <View style={{ marginTop: 8 }}>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>Units for {selectedSubject}</Text>
                {studyMaterials[selectedSubject].map((u, i) => (
                  <TouchableOpacity
                    key={i}
                    style={{ padding: 6, backgroundColor: "#e0f7fa", borderRadius: 4, marginVertical: 3 }}
                    onPress={() => Alert.alert("Download", `Downloading: ${u.file}`)}
                  >
                    <Text>{u.unit}: {u.file}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </>
        )}

        {sidebarOption === "Goals" && (
          <View>
            <TextInput placeholder="Enter new goal" value={newGoal} onChangeText={setNewGoal} style={styles.input} />
            <TouchableOpacity style={styles.addBtn} onPress={() => { if(newGoal.trim()){setGoals([...goals,newGoal]); setNewGoal("")} }}>
              <Text style={{ color: "#fff" }}>Add Goal</Text>
            </TouchableOpacity>
            {goals.map((g,i)=><Text key={i}>• {g}</Text>)}
          </View>
        )}

        {sidebarOption === "Feedback" && (
          <>
            {facultyProfiles.map(f => (
              <View key={f.id} style={styles.facultyCard}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image source={f.pic} style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }} />
                  <Text style={{ fontWeight: "bold" }}>{f.name}</Text>
                </View>
                <TouchableOpacity style={styles.giveFeedbackBtn} onPress={() => { setSelectedFaculty(f.name); setFeedbackVisible(true); }}>
                  <Text style={{ color: "#fff" }}>Give Feedback</Text>
                </TouchableOpacity>
              </View>
            ))}

            <Modal visible={feedbackVisible} transparent animationType="slide">
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <Text style={{ fontWeight: "bold", fontSize: 16 }}>Feedback for {selectedFaculty}</Text>
                  <TextInput multiline style={styles.input} placeholder="Enter feedback" value={feedbackText} onChangeText={setFeedbackText} />
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <TouchableOpacity style={[styles.addBtn,{flex:1, marginRight:5}]} onPress={()=>{ if(feedbackText.trim()){Alert.alert("Feedback Submitted",`Faculty: ${selectedFaculty}\n\n${feedbackText}`); setFeedbackText(""); setFeedbackVisible(false);}}}><Text style={{color:"#fff", textAlign:"center"}}>Submit</Text></TouchableOpacity>
                    <TouchableOpacity style={[styles.addBtn,{backgroundColor:"gray", flex:1, marginLeft:5}]} onPress={()=>setFeedbackVisible(false)}><Text style={{color:"#fff", textAlign:"center"}}>Cancel</Text></TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },
  header: { flexDirection: "row", alignItems: "center", padding: 10, backgroundColor: "#007bff" },
  headerTitle: { color: "#fff", fontWeight: "bold", fontSize: 14, flex: 1, textAlign: "center" },
  menuBtn: { padding: 5 },
  sidebar: { position: "absolute", top: 0, bottom: 0, left: 0, width: sidebarWidth, backgroundColor: "#fff", zIndex: 10, elevation: 10, padding: 10 },
  sidebarBtn: { paddingVertical: 8 },
  sidebarBtnText: { fontSize: 14, color: "#333" },
  sidebarBtnActiveText: { color: "#007bff", fontWeight: "bold" },
  semTitle: { fontSize: 14, color: "#555" },
  mainContent: { flex: 1, padding: 10, marginTop: 50 },
  subjectCard: { padding: 8, backgroundColor: "#e8f0fe", borderRadius: 6, marginVertical: 4 },
  dashboardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  logoutButton: { marginTop: 20, backgroundColor: "#ff4d4d", padding: 10, borderRadius: 6, alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "bold" },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.3)", zIndex: 5 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginVertical: 8, backgroundColor: "#fff" },
  addBtn: { backgroundColor: "#007bff", padding: 10, borderRadius: 6, alignItems: "center", marginVertical: 5 },
  facultyCard: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#f9f9f9", padding: 10, marginVertical: 6, borderRadius: 8 },
  giveFeedbackBtn: { backgroundColor: "#007bff", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalBox: { backgroundColor: "#fff", padding: 15, borderRadius: 8, width: "85%" },
});
