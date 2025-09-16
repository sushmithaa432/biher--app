import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface SidebarProps {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
  selectedSemester: number | null;
  setSelectedSemester: (v: number | null) => void;
  semesters: { sem: string }[];
}

export default function Sidebar({
  expanded,
  setExpanded,
  selectedSemester,
  setSelectedSemester,
  semesters,
}: SidebarProps) {
  return (
    <View style={styles.sidebar}>
      <Text style={styles.user}>Jane Doe</Text>
      <Text style={styles.info}>Roll No: BT2025101</Text>
      <Text style={styles.info}>Dept: IT</Text>

      {/* Semester Toggle */}
      <TouchableOpacity
        onPress={() => setExpanded(!expanded)}
        style={styles.semesterButton}
      >
        <Text style={styles.semesterText}>Semester</Text>
      </TouchableOpacity>

      {/* Show Semesters */}
      {expanded &&
        semesters.map((s, index) => (
          <TouchableOpacity
            key={index}
            onPress={() =>
              setSelectedSemester(selectedSemester === index ? null : index)
            }
          >
            <Text
              style={[
                styles.semOption,
                selectedSemester === index && styles.activeSem,
              ]}
            >
              {s.sem}
            </Text>
          </TouchableOpacity>
        ))}

      {/* Other Menu */}
      <Text style={styles.menu}>Overall Performance</Text>
      <Text style={styles.menu}>Backlogs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 200,
    backgroundColor: "#f4f4f4",
    padding: 10,
  },
  user: { fontSize: 16, fontWeight: "bold" },
  info: { fontSize: 12, marginBottom: 5 },
  semesterButton: { marginTop: 20, marginBottom: 5 },
  semesterText: { fontSize: 14, fontWeight: "bold", color: "blue" },
  semOption: { paddingVertical: 5, paddingLeft: 10 },
  activeSem: { backgroundColor: "#d0e6ff", borderRadius: 5 },
  menu: { marginTop: 15, fontSize: 14 },
});
