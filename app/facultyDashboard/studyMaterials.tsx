import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import useApi from "../../scripts/UseApi";

interface Material {
  id: string;
  subject: string;
  folder: string;
  title: string;
  link?: string;
  fileName?: string;
}

const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "Biology",
  "English",
  "History",
  "Economics",
  "Electronics",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Statistics",
  "Environmental Science",
  "Psychology",
];

export default function StudyMaterials() {
  const api = useApi();
  const [uploadSubject, setUploadSubject] = useState("");
  const [folder, setFolder] = useState("");
  const [folders, setFolders] = useState<string[]>([]);
  const [showFolderDropdown, setShowFolderDropdown] = useState(false);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [file, setFile] = useState<any>(null);
  const [ackMessage, setAckMessage] = useState("");
  const [materials, setMaterials] = useState<Material[]>([]);
  const [selectedViewSubject, setSelectedViewSubject] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({});
      if (!result.canceled) setFile(result.assets[0]);
    } catch (err) {
      console.log(err);
      Alert.alert("Error picking file");
    }
  };

  const uploadMaterial = async () => {
    if (!uploadSubject || !title) {
      Alert.alert("Please select subject and enter title");
      return;
    }

    const selectedFolder = folder.trim() || "General";
    setLoading(true);

    try {
      const materialData = {
        subject: uploadSubject,
        folder: selectedFolder,
        title,
        description: "",
        category: "Notes",
        link: link || undefined,
        fileName: file?.name,
        fileUrl: file?.uri,
      };

      const res = await api.uploadStudyMaterial(materialData);
      
      if (res.data) {
        setAckMessage("✅ Material uploaded successfully!");
        setTitle("");
        setLink("");
        setFile(null);
        setShowFolderDropdown(false);

        if (selectedFolder !== "General" && !folders.includes(selectedFolder)) {
          setFolders([...folders, selectedFolder]);
        }

        // Refresh materials list
        fetchMaterials();
      } else {
        Alert.alert("Error", res.error || "Failed to upload material");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to upload material");
    } finally {
      setLoading(false);
      setTimeout(() => setAckMessage(""), 3000);
    }
  };

  const fetchMaterials = async () => {
    try {
      const res = await api.getStudyMaterials();
      if (res.data) {
        setMaterials(res.data as any[]);
      }
    } catch (error) {
      console.error("Error fetching materials:", error);
    }
  };

  React.useEffect(() => {
    fetchMaterials();
  }, []);

  const filteredFolders = folders.filter((f) =>
    f.toLowerCase().includes(folder.toLowerCase())
  );

  const sidebarSubjects = Array.from(
    new Set([...SUBJECTS.slice(0, 6), ...materials.map((m) => m.subject)])
  );

  const allFolders = ["General", ...folders];

  return (
    <View style={styles.screen}>
      {/* ============ Upload Section ============ */}
      <View style={styles.container}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
          <MaterialCommunityIcons name="upload" size={22} color="#004aad" />
          <Text style={[styles.header, { marginLeft: 8 }]}>Upload Study Materials</Text>
        </View>

        {/* Subject Selection */}
        <Text style={styles.label}>Select Subject</Text>
        <View style={styles.subjectContainer}>
          {SUBJECTS.slice(0, 6).map((subj) => (
            <TouchableOpacity
              key={subj}
              onPress={() => setUploadSubject(subj)}
              style={[
                styles.subjectBlock,
                uploadSubject === subj && { backgroundColor: "#004aad" },
              ]}
            >
              <Text
                style={{
                  color: uploadSubject === subj ? "#fff" : "#004aad",
                  fontWeight: "bold",
                }}
              >
                {subj}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Folder Input */}
        <Text style={styles.label}>Folder</Text>
        <TextInput
          style={styles.input}
          placeholder="Select or create folder (default: General)"
          value={folder}
          onChangeText={(text) => setFolder(text)}
          onFocus={() => setShowFolderDropdown(true)}
        />
        {showFolderDropdown && (
          <View style={styles.suggestionContainer}>
            {filteredFolders.map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => {
                  setFolder(f);
                  setShowFolderDropdown(false);
                }}
                style={styles.suggestionItem}
              >
                <Text>{f}</Text>
              </TouchableOpacity>
            ))}
            {folder && !folders.includes(folder) && (
              <TouchableOpacity
                onPress={() => {
                  setFolders([...folders, folder]);
                  setShowFolderDropdown(false);
                  Alert.alert(`Folder "${folder}" created`);
                }}
                style={[styles.suggestionItem, { backgroundColor: "#eaf2ff" }]}
              >
                <Text style={{ color: "#004aad" }}>
                  <Ionicons name="add-circle-outline" size={16} color="#004aad" /> Create
                  folder "{folder}"
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Title Input */}
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter title"
          value={title}
          onChangeText={setTitle}
        />

        {/* Link Input */}
        <Text style={styles.label}>Link (optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter link"
          value={link}
          onChangeText={setLink}
        />

        {/* File Picker */}
        <Text style={styles.label}>File</Text>
        <TextInput
          style={styles.input}
          placeholder="Pick a file"
          value={file?.name || ""}
          editable={false}
        />
        <TouchableOpacity style={styles.fileButton} onPress={pickFile}>
          <Ionicons name="document-attach-outline" size={18} color="#fff" />
          <Text style={styles.fileButtonText}> Select File</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadButton} onPress={uploadMaterial}>
          <MaterialCommunityIcons name="cloud-upload-outline" size={20} color="#fff" />
          <Text style={styles.uploadButtonText}> Upload Material</Text>
        </TouchableOpacity>

        {ackMessage ? (
          <View style={styles.ackContainer}>
            <Text style={styles.ackText}>{ackMessage}</Text>
          </View>
        ) : null}
      </View>

      {/* ============ Floating View Section ============ */}
      <View style={styles.viewSection}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <FontAwesome5 name="folder-open" size={20} color="#004aad" />
          <Text style={[styles.header, { marginLeft: 8 }]}>View Uploaded Materials</Text>
        </View>

        <View style={{ flexDirection: "row", marginTop: 10 }}>
          {/* Sidebar */}
          <View style={styles.sidebar}>
            {sidebarSubjects.slice(0, 6).map((subj) => (
              <TouchableOpacity
                key={subj}
                onPress={() => setSelectedViewSubject(subj)}
                style={[
                  styles.subjectBlock,
                  selectedViewSubject === subj && { backgroundColor: "#004aad" },
                ]}
              >
                <Text
                  style={{
                    color: selectedViewSubject === subj ? "#fff" : "#004aad",
                    fontWeight: "bold",
                  }}
                >
                  {subj}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Material Display Area */}
          <ScrollView style={{ flex: 1, paddingHorizontal: 10 }}>
            {!selectedViewSubject ? (
              <Text
                style={{
                  textAlign: "center",
                  marginTop: 20,
                  fontStyle: "italic",
                  color: "#555",
                }}
              >
                Select a subject to proceed
              </Text>
            ) : (() => {
              const subjectMaterials = materials.filter(
                (m) => m.subject === selectedViewSubject
              );
              if (subjectMaterials.length === 0) {
                return (
                  <Text
                    style={{
                      textAlign: "center",
                      marginTop: 10,
                      color: "#444",
                    }}
                  >
                    No materials uploaded for {selectedViewSubject}
                  </Text>
                );
              }

              return allFolders.map((f) => {
                const folderMaterials = subjectMaterials.filter(
                  (m) => m.folder === f
                );
                if (folderMaterials.length === 0) return null;

                return (
                  <View key={f} style={{ marginBottom: 15 }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Ionicons name="folder-open-outline" size={18} color="#004aad" />
                      <Text style={[styles.folderHeader, { marginLeft: 5 }]}>{f}</Text>
                    </View>
                    {folderMaterials.map((item) => (
                      <View key={item.id} style={styles.materialItem}>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                          <Ionicons name="document-text-outline" size={16} color="#003580" />
                          <Text style={styles.materialText}> {item.title}</Text>
                        </View>
                        {item.link ? (
                          <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Ionicons name="link-outline" size={16} color="#004aad" />
                            <Text style={styles.linkText}> {item.link}</Text>
                          </View>
                        ) : null}
                        {item.fileName ? (
                          <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <MaterialCommunityIcons
                              name="file-outline"
                              size={16}
                              color="#555"
                            />
                            <Text style={{ color: "#555" }}> {item.fileName}</Text>
                          </View>
                        ) : null}
                      </View>
                    ))}
                  </View>
                );
              });
            })()}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f2f6ff",
    padding: 10,
  },
  container: {
    margin: 10,
    padding: 20,
    backgroundColor: "#e0ebff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#004aad",
  },
  label: { fontWeight: "bold", color: "#003580", marginTop: 10 },
  subjectContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  subjectBlock: {
    padding: 10,
    margin: 5,
    backgroundColor: "#f2f6ff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#004aad",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aac4ff",
    padding: 8,
    borderRadius: 5,
    marginTop: 5,
    backgroundColor: "#fff",
  },
  suggestionContainer: {
    borderWidth: 1,
    borderColor: "#aac4ff",
    borderTopWidth: 0,
    borderRadius: 5,
    marginTop: -5,
    backgroundColor: "#fff",
    zIndex: 100,
  },
  suggestionItem: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  fileButton: {
    backgroundColor: "#004aad",
    padding: 10,
    marginTop: 10,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  fileButtonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  uploadButton: {
    backgroundColor: "#2ecc71",
    padding: 12,
    marginTop: 15,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  uploadButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    marginLeft: 6,
  },
  ackContainer: {
    backgroundColor: "#eaffea",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  ackText: {
    color: "#006400",
    fontWeight: "bold",
    textAlign: "center",
  },
  viewSection: {
    marginTop: 15,
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  sidebar: {
    width: 150,
    marginRight: 15,
  },
  folderHeader: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#004aad",
    marginBottom: 5,
  },
  materialItem: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#d9e4ff",
    borderRadius: 5,
    marginBottom: 5,
    backgroundColor: "#f8faff",
  },
  materialText: { fontWeight: "bold", color: "#003580" },
  linkText: { color: "#004aad" },
});
