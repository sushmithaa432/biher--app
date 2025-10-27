import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View
} from "react-native";
import useApi from "../../scripts/UseApi";

export default function Marks() {
  const { width: screenWidth } = useWindowDimensions();
  const { getSubjectMarks, updateMarks, getSubjectsList, loading, error } = useApi();
  
  const [students, setStudents] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [subjectDropdown, setSubjectDropdown] = useState(false);

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchMarks();
    }
  }, [selectedSubject]);

  const fetchSubjects = async () => {
    const { data } = await getSubjectsList();
    if (data) {
      const subjectList = Array.isArray(data) ? data : [];
      setSubjects(subjectList);
      if (subjectList.length > 0) {
        setSelectedSubject(subjectList[0]._id);
      }
    }
  };

  const fetchMarks = async () => {
    if (!selectedSubject) return;
    const { data } = await getSubjectMarks(selectedSubject);
    if (data) {
      setStudents(Array.isArray(data) ? data : []);
    }
  };

  const handleSave = async () => {
    if (!selectedSubject) {
      Alert.alert("Error", "Please select a subject");
      return;
    }

    const { error: apiError } = await updateMarks(selectedSubject, students);
    if (apiError) {
      Alert.alert("Error", apiError);
    } else {
      Alert.alert("Success", "Marks updated successfully");
      setIsEditing(false);
      fetchMarks();
    }
  };

  const updateMark = (studentId: string, field: string, value: string) => {
    const numValue = parseFloat(value.replace(/[^0-9.]/g, "")) || 0;
    setStudents((prev) =>
      prev.map((s) =>
        s._id === studentId
          ? { ...s, [field]: numValue }
          : s
      )
    );
  };

  const getGrade = (total: number) => {
    if (total >= 96) return "O";
    if (total >= 91) return "A+";
    if (total >= 86) return "A";
    if (total >= 81) return "B+";
    if (total >= 76) return "B";
    if (total >= 71) return "C+";
    if (total >= 61) return "C";
    if (total >= 51) return "D+";
    if (total >= 41) return "D";
    return "F";
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#0758af" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.subjectSelector}>
          <TouchableOpacity
            onPress={() => setSubjectDropdown(!subjectDropdown)}
            style={styles.subjectBtn}
          >
            <Text style={styles.subjectBtnText}>
              {subjects.find((s) => s._id === selectedSubject)?.name || "Select Subject"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#fff" />
          </TouchableOpacity>

          {subjectDropdown && (
            <View style={styles.dropdownMenu}>
              {subjects.map((subj) => (
                <TouchableOpacity
                  key={subj._id}
                  onPress={() => {
                    setSelectedSubject(subj._id);
                    setSubjectDropdown(false);
                  }}
                  style={[styles.dropdownItem, selectedSubject === subj._id && styles.dropdownItemActive]}
                >
                  <Text style={styles.dropdownItemText}>{subj.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            onPress={() => setIsEditing(!isEditing)}
            style={[styles.iconBtn, isEditing && styles.iconBtnActive]}
          >
            <Ionicons name={isEditing ? "close" : "create"} size={20} color="#fff" />
          </TouchableOpacity>
          {isEditing && (
            <TouchableOpacity onPress={handleSave} style={[styles.iconBtn, styles.saveBtn]}>
              <Ionicons name="save" size={20} color="#fff" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Marks Table */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={[styles.cell, styles.headerCell, { width: 80 }]}>Roll No</Text>
            <Text style={[styles.cell, styles.headerCell, { width: 150 }]}>Name</Text>
            <Text style={[styles.cell, styles.headerCell, { width: 80 }]}>Internal</Text>
            <Text style={[styles.cell, styles.headerCell, { width: 80 }]}>Semester</Text>
            <Text style={[styles.cell, styles.headerCell, { width: 80 }]}>Total</Text>
            <Text style={[styles.cell, styles.headerCell, { width: 70 }]}>Grade</Text>
          </View>

          {/* Student Rows */}
          {students.map((student) => {
            const total = (student.internal || 0) + (student.semester || 0);
            const grade = getGrade(total);

            return (
              <View key={student._id} style={styles.dataRow}>
                <Text style={[styles.cell, { width: 80 }]}>{student.rollNo}</Text>
                <Text style={[styles.cell, { width: 150 }]} numberOfLines={1}>{student.studentId?.name || "N/A"}</Text>
                
                {isEditing ? (
                  <>
                    <TextInput
                      style={[styles.cell, styles.input, { width: 80 }]}
                      value={String(student.internal || "")}
                      keyboardType="numeric"
                      onChangeText={(val) => updateMark(student._id, "internal", val)}
                    />
                    <TextInput
                      style={[styles.cell, styles.input, { width: 80 }]}
                      value={String(student.semester || "")}
                      keyboardType="numeric"
                      onChangeText={(val) => updateMark(student._id, "semester", val)}
                    />
                  </>
                ) : (
                  <>
                    <Text style={[styles.cell, { width: 80 }]}>{student.internal || 0}</Text>
                    <Text style={[styles.cell, { width: 80 }]}>{student.semester || 0}</Text>
                  </>
                )}
                
                <Text style={[styles.cell, { width: 80, fontWeight: "bold" }]}>{total}</Text>
                <Text style={[styles.cell, { width: 70, color: "#0758af", fontWeight: "bold" }]}>{grade}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Students</Text>
          <Text style={styles.statValue}>{students.length}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Avg. Total</Text>
          <Text style={styles.statValue}>
            {students.length > 0
              ? Math.round(
                  students.reduce((sum, s) => sum + ((s.internal || 0) + (s.semester || 0)), 0) /
                  students.length
                )
              : 0}
          </Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Pass %</Text>
          <Text style={styles.statValue}>
            {students.length > 0
              ? Math.round(
                  (students.filter(
                    (s) => ((s.internal || 0) + (s.semester || 0)) >= 50
                  ).length / students.length) * 100
                )
              : 0}%
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb" },
  centerContent: { justifyContent: "center", alignItems: "center" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  subjectSelector: { position: "relative", flex: 1 },
  subjectBtn: {
    flexDirection: "row",
    backgroundColor: "#0758af",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  subjectBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  dropdownMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginTop: 8,
    zIndex: 1000,
    minWidth: 200,
  },
  dropdownItem: { paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  dropdownItemActive: { backgroundColor: "#f0f8ff" },
  dropdownItemText: { fontSize: 14, color: "#333" },
  buttonGroup: { flexDirection: "row", gap: 10 },
  iconBtn: {
    backgroundColor: "#6b7280",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnActive: { backgroundColor: "#f59e0b" },
  saveBtn: { backgroundColor: "#27ae60" },
  headerRow: { flexDirection: "row", backgroundColor: "#0758af" },
  dataRow: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#eee", backgroundColor: "#fff" },
  cell: { padding: 12, justifyContent: "center", alignItems: "center", borderRightWidth: 1, borderRightColor: "#eee" },
  headerCell: { color: "#fff", fontWeight: "bold", backgroundColor: "#0758af" },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", textAlign: "center" },
  statsContainer: { flexDirection: "row", gap: 12, padding: 16 },
  statCard: { flex: 1, backgroundColor: "#fff", padding: 14, borderRadius: 10, alignItems: "center", elevation: 2 },
  statLabel: { fontSize: 12, color: "#999", marginBottom: 6 },
  statValue: { fontSize: 20, fontWeight: "bold", color: "#0758af" },
  errorText: { fontSize: 16, color: "#e74c3c", fontWeight: "600" },
});