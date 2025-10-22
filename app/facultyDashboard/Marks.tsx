import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Platform,
  useWindowDimensions,
  FlatList,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Slider from "@react-native-community/slider";

export default function Marks() {
  const { width: screenWidth } = useWindowDimensions();
  const [students, setStudents] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("Data Structures");
  const [subjectDropdown, setSubjectDropdown] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);

  const [internalFormula, setInternalFormula] = useState("CLA1+CLA2+CLA3");
  const [finalFormula, setFinalFormula] = useState(
    "Internal+Semester+CLA1+CLA2+CLA3+A1+A2+A3"
  );

  const [editingFormulaField, setEditingFormulaField] = useState<"internal" | "final" | null>(null);
  const [editingFormulaValue, setEditingFormulaValue] = useState("");
  const [textWidth, setTextWidth] = useState(120);

  const [downloadDropdown, setDownloadDropdown] = useState(false);
  const [selectedExams, setSelectedExams] = useState<string[]>([]);

  const subjectsList = ["Data Structures", "Database Systems", "AI"];
  const examOptions = ["CLA1", "CLA2", "CLA3", "A1", "A2", "A3"];

  const fixedColumns = 3;
  const totalColumns = fixedColumns + examOptions.length + 4; // Internal, Semester, Final, Grade
  const flexibleWidth = (screenWidth - fixedColumns * 100) / (totalColumns - fixedColumns);
  const fixedCellWidth = 100;

  useEffect(() => {
    const initialData = Array.from({ length: 10 }).map((_, i) => ({
      id: i + 1,
      name: `Student ${i + 1}`,
      rollNo: `IT${i + 1}`,
      CLA1: Math.floor(Math.random() * 50),
      CLA2: Math.floor(Math.random() * 50),
      CLA3: Math.floor(Math.random() * 50),
      A1: Math.floor(Math.random() * 50),
      A2: Math.floor(Math.random() * 50),
      A3: Math.floor(Math.random() * 50),
      Internal: Math.floor(Math.random() * 30),
      Semester: Math.floor(Math.random() * 50),
    }));
    setStudents(initialData);
  }, []);

  const toggleEdit = () => setIsEditing(!isEditing);

  const updateMark = (id: number, field: string, value: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value.replace(/[^0-9]/g, "") } : s))
    );
  };

  const handleSave = () => alert("Marks saved successfully!");

  const evaluateFormula = (formula: string, s: any) => {
    try {
      const formulaStr = formula.replace(/\b([A-Za-z0-9]+)\b/g, (match) => s[match] ?? 0);
      // eslint-disable-next-line no-eval
      return eval(formulaStr);
    } catch {
      return 0;
    }
  };

  const getGrade = (total: number) => {
    if (total >= 90) return "A+";
    if (total >= 80) return "A";
    if (total >= 70) return "B+";
    if (total >= 60) return "B";
    if (total >= 50) return "C";
    return "F";
  };

  const toggleExamSelection = (exam: string) => {
    setSelectedExams((prev) =>
      prev.includes(exam) ? prev.filter((e) => e !== exam) : [...prev, exam]
    );
  };

  const handleDownload = () => {
    if (selectedExams.length === 0) {
      alert("Select at least one exam to download!");
      return;
    }

    const wb = XLSX.utils.book_new();

    selectedExams.forEach((exam) => {
      const dataToExport = students.map((s) => {
        let value: number | string;

        if (examOptions.includes(exam)) value = s[exam];
        else if (exam === "Internal") value = evaluateFormula(internalFormula, s);
        else if (exam === "Final")
          value = evaluateFormula(finalFormula, { ...s, Internal: evaluateFormula(internalFormula, s) });
        else if (exam === "Semester") value = s.Semester;
        else return null;

        return {
          ID: s.id,
          Name: s.name,
          RollNo: s.rollNo,
          [exam]: value,
        };
      }).filter(Boolean);

      const ws = XLSX.utils.json_to_sheet(dataToExport);
      XLSX.utils.book_append_sheet(wb, ws, exam);
    });

    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, `Selected_Exams_Marks.xlsx`);
    setDownloadDropdown(false);
    setSelectedExams([]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Overlay */}
      {subjectDropdown && (
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setSubjectDropdown(false)} />
      )}

      {/* Top Bar */}
      <View style={{ zIndex: 1000 }}>
        <View style={styles.topBar}>
          {/* Subject Dropdown */}
          <View style={{ position: "relative" }}>
            <TouchableOpacity
              onPress={() => setSubjectDropdown(!subjectDropdown)}
              style={styles.subjectBtn}
            >
              <Text style={styles.title}>{selectedSubject}</Text>
              <Ionicons name="chevron-down-outline" size={18} color="white" />
            </TouchableOpacity>

            {subjectDropdown && (
              <View style={styles.subjectDropdown}>
                {subjectsList.map((subj) => (
                  <TouchableOpacity
                    key={subj}
                    style={styles.examOption}
                    onPress={() => {
                      setSelectedSubject(subj);
                      setSubjectDropdown(false);
                    }}
                  >
                    <Text style={styles.examText}>{subj}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Icons */}
          <View style={styles.iconRow}>
            {[
              {
                icon: isEditing ? "close-outline" : "create-outline",
                tooltipText: isEditing ? "Cancel Edit" : "Edit",
                onPress: toggleEdit,
                bg: "#f1b072ff",
              },
              {
                icon: "save-outline",
                tooltipText: "Save",
                onPress: handleSave,
                bg: "#7d6ba8ff",
              },
              {
                icon: "download-outline",
                tooltipText: "Download",
                onPress: () => setDownloadDropdown(!downloadDropdown),
                bg: "#12be76ff",
              },
            ].map((item, idx) => (
              <View key={idx} style={{ position: "relative", marginLeft: idx === 0 ? 0 : 10 }}>
                <TouchableOpacity
                  style={[styles.iconBtn, { backgroundColor: item.bg }]}
                  onPress={item.onPress}
                  {...(Platform.OS === "web"
                    ? { onMouseEnter: () => setTooltip(item.tooltipText), onMouseLeave: () => setTooltip(null) }
                    : { onPressIn: () => setTooltip(item.tooltipText), onPressOut: () => setTooltip(null) })}
                >
                  <Ionicons name={item.icon as any} size={22} color="white" />
                </TouchableOpacity>

                {tooltip === item.tooltipText && (
                  <View style={styles.tooltip}>
                    <Text style={{ color: "black", fontSize: 12 }}>{item.tooltipText}</Text>
                  </View>
                )}

                {item.icon === "download-outline" && downloadDropdown && (
                  <View style={styles.downloadDropdown}>
                    {["CLA1","CLA2","CLA3","A1","A2","A3","Internal","Semester","Final"].map((exam) => (
                      <TouchableOpacity
                        key={exam}
                        style={[styles.downloadOption, selectedExams.includes(exam) && { backgroundColor: "#d1d5db" }]}
                        onPress={() => toggleExamSelection(exam)}
                      >
                        <Text>{exam}</Text>
                      </TouchableOpacity>
                    ))}
                    <TouchableOpacity
                      style={[styles.downloadOption, { backgroundColor: "#7d6ba8ff", marginTop: 5 }]}
                      onPress={handleDownload}
                    >
                      <Text style={{ color: "white" }}>Download</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Table */}
      <ScrollView horizontal>
        <View>
          {/* Header */}
          <View style={[styles.row, styles.stickyHeader]}>
            <Text style={[styles.cell, { width: fixedCellWidth, borderLeftWidth: 1 }]}>#</Text>
            <Text style={[styles.cell, { width: fixedCellWidth }]}>Name</Text>
            <Text style={[styles.cell, { width: fixedCellWidth }]}>Roll No</Text>

            {examOptions.map((exam) => (
              <Text key={exam} style={[styles.cell, { width: flexibleWidth }]}>{exam}</Text>
            ))}

            <View style={[styles.cell, { width: flexibleWidth }]}>
              <Text>Internal</Text>
              {isEditing && editingFormulaField === "internal" && (
                <TextInput
                  value={editingFormulaValue}
                  onChangeText={(text) => {
                    setEditingFormulaValue(text);
                    setTextWidth(Math.max(60, text.length * 8));
                  }}
                  onBlur={() => {
                    setInternalFormula(editingFormulaValue);
                    setEditingFormulaField(null);
                  }}
                  autoFocus
                  style={[styles.popupInput, { width: textWidth }]}
                />
              )}
              {isEditing && editingFormulaField !== "internal" && (
                <TouchableOpacity
                  style={styles.formulaBox}
                  onPress={() => {
                    setEditingFormulaField("internal");
                    setEditingFormulaValue(internalFormula);
                    setTextWidth(120);
                  }}
                >
                  <Text numberOfLines={1} ellipsizeMode="tail">{internalFormula}</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={[styles.cell, { width: flexibleWidth }]}>Semester</Text>

            <View style={[styles.cell, { width: flexibleWidth }]}>
              <Text>Final</Text>
              {isEditing && editingFormulaField === "final" && (
                <TextInput
                  value={editingFormulaValue}
                  onChangeText={(text) => {
                    setEditingFormulaValue(text);
                    setTextWidth(Math.max(60, text.length * 8));
                  }}
                  onBlur={() => {
                    setFinalFormula(editingFormulaValue);
                    setEditingFormulaField(null);
                  }}
                  autoFocus
                  style={[styles.popupInput, { width: textWidth }]}
                />
              )}
              {isEditing && editingFormulaField !== "final" && (
                <TouchableOpacity
                  style={styles.formulaBox}
                  onPress={() => {
                    setEditingFormulaField("final");
                    setEditingFormulaValue(finalFormula);
                    setTextWidth(120);
                  }}
                >
                  <Text numberOfLines={1} ellipsizeMode="tail">{finalFormula}</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={[styles.cell, { width: flexibleWidth }]}>Grade</Text>
          </View>

          {/* Body */}
          {students.map((s) => {
            const internalTotal = evaluateFormula(internalFormula, s);
            const finalTotal = evaluateFormula(finalFormula, { ...s, Internal: internalTotal });
            const grade = getGrade(finalTotal);

            const hasValue = examOptions.some((exam) => s[exam] > 0) || s.Internal > 0 || s.Semester > 0;

            return (
              <View
                key={s.id}
                style={[styles.row, hasValue && { backgroundColor: "#e0f2fe" }]}
              >
                <Text style={[styles.cell, { width: fixedCellWidth, borderLeftWidth: 1 }]}>{s.id}</Text>
                <Text style={[styles.cell, { width: fixedCellWidth }]}>{s.name}</Text>
                <Text style={[styles.cell, { width: fixedCellWidth }]}>{s.rollNo}</Text>

                {examOptions.map((exam) =>
                  isEditing ? (
                    <TextInput
                      key={exam}
                      style={[styles.inputCell, { width: flexibleWidth }]}
                      value={String(s[exam])}
                      keyboardType="numeric"
                      onChangeText={(text) => updateMark(s.id, exam, text)}
                    />
                  ) : (
                    <Text key={exam} style={[styles.cell, { width: flexibleWidth }]}>{s[exam]}</Text>
                  )
                )}

                {isEditing ? (
                  <>
                    <TextInput
                      style={[styles.inputCell, { width: flexibleWidth }]}
                      value={String(s.Internal)}
                      keyboardType="numeric"
                      onChangeText={(text) => updateMark(s.id, "Internal", text)}
                    />
                    <TextInput
                      style={[styles.inputCell, { width: flexibleWidth }]}
                      value={String(s.Semester)}
                      keyboardType="numeric"
                      onChangeText={(text) => updateMark(s.id, "Semester", text)}
                    />
                  </>
                ) : (
                  <>
                    <Text style={[styles.cell, { width: flexibleWidth }]}>{internalTotal}</Text>
                    <Text style={[styles.cell, { width: flexibleWidth }]}>{s.Semester}</Text>
                  </>
                )}

                <Text style={[styles.cell, { width: flexibleWidth }]}>{finalTotal}</Text>
                <Text style={[styles.cell, { width: flexibleWidth }]}>{grade}</Text>
              </View>
            );
          })}

          {/* Average Pass Mark Row */}
          <View style={[styles.row, { backgroundColor: "#fde68a" }]}>
            <Text style={[styles.cell, { width: fixedCellWidth, borderLeftWidth: 1 }]}>-</Text>
            <Text style={[styles.cell, { width: fixedCellWidth }]}>Average</Text>
            <Text style={[styles.cell, { width: fixedCellWidth }]}></Text>

            {examOptions.map((exam) => {
              const avg = Math.round(
                students.reduce((sum, s) => sum + (s[exam] ?? 0), 0) / students.length
              );
              return <Text key={exam} style={[styles.cell, { width: flexibleWidth }]}>{avg}</Text>;
            })}

            {/* Internal Avg */}
            <Text style={[styles.cell, { width: flexibleWidth }]}>
              {Math.round(
                students.reduce((sum, s) => sum + evaluateFormula(internalFormula, s), 0) / students.length
              )}
            </Text>

            {/* Semester Avg */}
            <Text style={[styles.cell, { width: flexibleWidth }]}>
              {Math.round(students.reduce((sum, s) => sum + (s.Semester ?? 0), 0) / students.length)}
            </Text>

            {/* Final Avg */}
            <Text style={[styles.cell, { width: flexibleWidth }]}>
              {Math.round(
                students.reduce(
                  (sum, s) => sum + evaluateFormula(finalFormula, { ...s, Internal: evaluateFormula(internalFormula, s) }),
                  0
                ) / students.length
              )}
            </Text>

            <Text style={[styles.cell, { width: flexibleWidth }]}></Text>
          </View>
        </View>
      </ScrollView>

      {/* Focus Area Section */}
      <FocusArea students={students} examOptions={[...examOptions, "Internal", "Semester", "Final"]} />
    </ScrollView>
  );
}

// Focus Area Component
const FocusArea = ({ students, examOptions }: any) => {
  const [showFocusArea, setShowFocusArea] = useState(true);
  const [minMarks, setMinMarks] = useState(50);
  const [selectedExam, setSelectedExam] = useState(examOptions[0] || "CLA1");

  const filteredStudents = students.filter(
    (s) => (s[selectedExam] ?? 0) <= minMarks
  );

  const animHeight = useRef(new Animated.Value(filteredStudents.length * 60)).current;

  useEffect(() => {
    Animated.timing(animHeight, {
      toValue: filteredStudents.length * 60,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [minMarks, filteredStudents.length, selectedExam]);

  return (
    <View style={styles.focusContainer}>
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
          <View style={{ flexDirection: "row", marginBottom: 10, alignItems: "center" }}>
            <Text style={{ fontSize: 16, fontWeight: "500", marginRight: 10 }}>Exam:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {examOptions.map((exam: string) => (
                <TouchableOpacity
                  key={exam}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 8,
                    backgroundColor: selectedExam === exam ? "#D9534F" : "#eee",
                    marginRight: 8,
                  }}
                  onPress={() => setSelectedExam(exam)}
                >
                  <Text style={{ color: selectedExam === exam ? "#fff" : "#000" }}>{exam}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text>Min Marks: {minMarks}</Text>
            <Slider
              style={{ flex: 1, marginLeft: 10 }}
              minimumValue={0}
              maximumValue={100}
              step={1}
              value={minMarks}
              onValueChange={setMinMarks}
            />
          </View>

          <Animated.View style={{ maxHeight: animHeight, overflow: "hidden", marginTop: 10 }}>
            {filteredStudents.map((s: any) => (
              <View key={s.id} style={{ flexDirection: "row", justifyContent: "space-between", padding: 10, backgroundColor: "#f8d7da", marginBottom: 5, borderRadius: 6 }}>
                <Text>{s.name} ({s.rollNo})</Text>
                <Text>{s[selectedExam]}</Text>
              </View>
            ))}
            {filteredStudents.length === 0 && <Text>No students under {minMarks} marks.</Text>}
          </Animated.View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10, backgroundColor: "#fafafaff",marginBottom:18, marginTop: 18},
  subjectBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#6366F1", padding: 8, borderRadius: 6 },
  title: { color: "#fff", marginRight: 5 },
  subjectDropdown: { position: "absolute", top: 40, left: 0, backgroundColor: "#fff", borderWidth: 1, borderColor: "#ccc", borderRadius: 6, zIndex: 1000 },
  examOption: { padding: 8 },
  examText: { color: "#000" },
  iconRow: { flexDirection: "row", alignItems: "center" },
  iconBtn: { padding: 10, borderRadius: 6 },
  tooltip: { position: "absolute", bottom: 40, left: 0, backgroundColor: "#fff", padding: 5, borderRadius: 4, borderWidth: 1, borderColor: "#ccc" },
  downloadDropdown: { position: "absolute", top: 50, right: 0, backgroundColor: "#fff", padding: 8, borderRadius: 6, borderWidth: 1, borderColor: "#ccc", zIndex: 1000 },
  downloadOption: { padding: 8 },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ccc", minHeight: 40, alignItems: "center" },
  cell: { borderRightWidth: 1, borderColor: "#ccc", padding: 6, textAlign: "center" },
  inputCell: { borderWidth: 1, borderColor: "#b0b0aaff", padding: 6, textAlign: "center" ,backgroundColor:"#f0eadfff"},
  stickyHeader: { position: "sticky", top: 0, backgroundColor: "#f3f4f6", zIndex: 10 },
  formulaBox: { padding: 4, borderWidth: 1, borderColor: "#ccc", borderRadius: 4, marginTop: 4 },
  popupInput: { borderWidth: 1, borderColor: "#e6e3d0ff", borderRadius: 4, padding: 4 },
  focusContainer: { margin: 10, padding: 10, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, marginTop: 30},
  focusHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  focusTitle: { fontWeight: "600", fontSize: 16, color: "#D9534F" },
});
