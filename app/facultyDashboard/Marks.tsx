import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
} from "react-native";
import Modal from "react-native-modal";
import * as XLSX from "xlsx";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

const subjectsList = [
  { id: "1", name: "Data Structures" },
  { id: "2", name: "Database Systems" },
  { id: "3", name: "Operating Systems" },
];

const columnsList = [
  "CLA1",
  "CLA2",
  "CLA3",
  "A1",
  "A2",
  "A3",
  "Semester",
  "Final",
];

// Generate unique students for each subject
const generateStudentsForSubject = (subjectId: string) => {
  return Array.from({ length: 50 }, (_, i) => {
    const base = (parseInt(subjectId) - 1) * 100;
    return {
      id: `${subjectId}-${i + 1}`,
      name: `Student ${base + i + 1}`,
      rollNo: `IT${base + i + 1}`,
      marks: {
        cla1: "",
        cla2: "",
        cla3: "",
        assign1: "",
        assign2: "",
        assign3: "",
        semester: "",
        final: "",
      },
    };
  });
};

export default function MarksScreen() {
  const [selectedSubject, setSelectedSubject] = useState(subjectsList[0].id);

  const [subjectStudents, setSubjectStudents] = useState({
    "1": generateStudentsForSubject("1"),
    "2": generateStudentsForSubject("2"),
    "3": generateStudentsForSubject("3"),
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([...columnsList]);

  const students = subjectStudents[selectedSubject];

  // Update marks for selected student
  const handleMarkChange = (studentId: string, field: string, value: string) => {
    setSubjectStudents((prev) => {
      const updated = { ...prev };
      updated[selectedSubject] = updated[selectedSubject].map((student) =>
        student.id === studentId
          ? { ...student, marks: { ...student.marks, [field]: value } }
          : student
      );
      return updated;
    });
  };

  // Save marks
  const handleSubmit = () => {
    const allFilled = students.every((s) =>
      Object.values(s.marks).every((val) => val !== "")
    );
    if (!allFilled) {
      Alert.alert("Incomplete", "Please enter marks for all students!");
      return;
    }
    Alert.alert("✅ Success", `Marks saved for ${subjectsList.find(s => s.id === selectedSubject)?.name}`);
  };

  // Toggle column selection
  const toggleColumn = (col: string) => {
    if (selectedColumns.includes(col)) {
      setSelectedColumns(selectedColumns.filter((c) => c !== col));
    } else {
      setSelectedColumns([...selectedColumns, col]);
    }
  };

  // Download selected columns as Excel
  const downloadExcel = async () => {
    const data = students.map((s) => {
      const row: any = {
        Name: s.name,
        RollNo: s.rollNo,
      };
      selectedColumns.forEach((col) => {
        switch (col) {
          case "CLA1": row.CLA1 = s.marks.cla1; break;
          case "CLA2": row.CLA2 = s.marks.cla2; break;
          case "CLA3": row.CLA3 = s.marks.cla3; break;
          case "A1": row.A1 = s.marks.assign1; break;
          case "A2": row.A2 = s.marks.assign2; break;
          case "A3": row.A3 = s.marks.assign3; break;
          case "Semester": row.Semester = s.marks.semester; break;
          case "Final": row.Final = s.marks.final; break;
        }
      });
      return row;
    });

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, subjectsList.find(s => s.id === selectedSubject)?.name || "Sheet1");
    const wbout = XLSX.write(wb, { type: "base64", bookType: "xlsx" });

    const uri = FileSystem.cacheDirectory + `${selectedSubject}_marks.xlsx`;
    await FileSystem.writeAsStringAsync(uri, wbout, { encoding: FileSystem.EncodingType.Base64 });
    await Sharing.shareAsync(uri, { mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    setModalVisible(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Header + Buttons at Top */}
        <View style={styles.headerRowTop}>
          <Text style={styles.header}>Faculty Marks Entry</Text>
          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity style={[styles.buttonSmall, { backgroundColor: "#10b981", marginRight: 8 }]} onPress={() => setModalVisible(true)}>
              <Text style={styles.buttonTextSmall}>Download</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.buttonSmall, { backgroundColor: "#2563eb" }]} onPress={handleSubmit}>
              <Text style={styles.buttonTextSmall}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Subject Selector */}
        <Text style={styles.subTitle}>Select Subject</Text>
        <View style={styles.subjectContainer}>
          {subjectsList.map((subj) => (
            <TouchableOpacity
              key={subj.id}
              style={[
                styles.subjectButton,
                selectedSubject === subj.id ? styles.selectedSubject : {},
              ]}
              onPress={() => setSelectedSubject(subj.id)}
            >
              <Text
                style={[
                  styles.subjectText,
                  selectedSubject === subj.id ? styles.selectedSubjectText : {},
                ]}
              >
                {subj.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Table */}
        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
          <View>
            {/* Table Header */}
            <View style={[styles.row, styles.headerRow]}>
              <Text style={[styles.cell, styles.headerCell, { width: 60 }]}>#</Text>
              <Text style={[styles.cell, styles.headerCell, { width: 150 }]}>Name</Text>
              <Text style={[styles.cell, styles.headerCell, { width: 100 }]}>Roll No</Text>
              {columnsList.map((title) => (
                <Text key={title} style={[styles.cell, styles.headerCell, { width: 90 }]}>{title}</Text>
              ))}
            </View>

            {/* Student Rows */}
            {students.map((student, index) => (
              <View key={student.id} style={[styles.row, index % 2 ? { backgroundColor: "#f1f5f9" } : {}]}>
                <Text style={[styles.cell, { width: 60 }]}>{index + 1}</Text>
                <Text style={[styles.cell, { width: 150 }]}>{student.name}</Text>
                <Text style={[styles.cell, { width: 100 }]}>{student.rollNo}</Text>
                {Object.keys(student.marks).map((field) => (
                  <TextInput
                    key={field}
                    style={[styles.cellInput, { width: 90 }]}
                    keyboardType="numeric"
                    value={student.marks[field as keyof typeof student.marks]}
                    onChangeText={(value) => handleMarkChange(student.id, field, value)}
                    placeholder="-"
                  />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Modal for column selection */}
        <Modal isVisible={modalVisible}>
          <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 10 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 10 }}>Select Columns to Export</Text>
            {columnsList.map((col) => (
              <View key={col} style={{ flexDirection: "row", alignItems: "center", marginVertical: 4 }}>
                <Switch value={selectedColumns.includes(col)} onValueChange={() => toggleColumn(col)} />
                <Text style={{ marginLeft: 10 }}>{col}</Text>
              </View>
            ))}
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
              <TouchableOpacity style={[styles.buttonSmall, { flex: 0.45 }]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonTextSmall}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.buttonSmall, { flex: 0.45, backgroundColor: "#10b981" }]} onPress={downloadExcel}>
                <Text style={styles.buttonTextSmall}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { padding: 12, paddingBottom: 100 },
  headerRowTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  header: { fontSize: 22, fontWeight: "700", color: "#1e293b" },
  subTitle: { fontSize: 16, fontWeight: "600", marginTop: 10, color: "#475569" },
  subjectContainer: { flexDirection: "row", flexWrap: "wrap", marginVertical: 10 },
  subjectButton: { backgroundColor: "#e2e8f0", borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12, margin: 4 },
  selectedSubject: { backgroundColor: "#2563eb" },
  subjectText: { color: "#334155", fontWeight: "600" },
  selectedSubjectText: { color: "#fff" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#e2e8f0", alignItems: "center" },
  headerRow: { backgroundColor: "#2563eb" },
  cell: { paddingVertical: 8, paddingHorizontal: 6, borderRightWidth: 1, borderColor: "#e2e8f0", textAlign: "center" },
  headerCell: { color: "#fff", fontWeight: "700", textAlign: "center" },
  cellInput: { borderWidth: 1, borderColor: "#cbd5e1", textAlign: "center", height: 35, borderRadius: 4, marginVertical: 4, backgroundColor: "#fff" },
  buttonSmall: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  buttonTextSmall: { color: "#fff", fontSize: 14, fontWeight: "700", textAlign: "center" },
});
