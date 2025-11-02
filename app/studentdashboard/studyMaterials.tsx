// app/studentdashboard/studyMaterials.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  Animated,
  useWindowDimensions,
  Easing,
  ActivityIndicator,
  Linking,
  Alert,
} from "react-native";
import { io } from "socket.io-client";
import useApi from "../../scripts/UseApi";

// File type icons
const pdfIcon = require("../../assets/icons/pdf.png");
const docIcon = require("../../assets/icons/doc.png");
const pptIcon = require("../../assets/icons/ppt.png");
const txtIcon = require("../../assets/icons/txt.png");
const linkIcon = require("../../assets/icons/link.png");

// Subjects
const subjects = [
  { id: "1", name: "Digital Image Processing", image: require("../../assets/maths.jpeg") },
  { id: "2", name: "Machine Learning", image: require("../../assets/physics.jpeg") },
  { id: "3", name: "Road Safety", image: require("../../assets/chemistry.jpeg") },
  { id: "4", name: "Block Chain Technology", image: require("../../assets/english.jpg") },
];

// Notes
const notes = [
  { id: "1", subject: "Biology", title: "Chapter 1 Notes.pdf", url: "https://example.com/bio1" },
  { id: "2", subject: "Mathematics", title: "Algebra Notes.docx", url: "https://example.com/math1" },
  { id: "3", subject: "Physics", title: "Mechanics Notes.pptx", url: "https://example.com/phy1" },
  { id: "4", subject: "English", title: "Reference Link", url: "https://example.com/englink" },
  { id: "5", subject: "Chemistry", title: "Organic Chemistry.pdf", url: "https://example.com/chem1" },
  { id: "6", subject: "Computer Science", title: "Data Structures.docx", url: "https://example.com/cs1" },
  { id: "7", subject: "Mathematics", title: "Integration Formulas.txt", url: "https://example.com/math2" },
  { id: "8", subject: "Biology", title: "Genetics Presentation.pptx", url: "https://example.com/bio2" },
];

// Get file icon
const getFileIcon = (title: string) => {
  const ext = title.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "pdf":
      return pdfIcon;
    case "doc":
    case "docx":
      return docIcon;
    case "ppt":
    case "pptx":
      return pptIcon;
    case "txt":
      return txtIcon;
    default:
      return linkIcon;
  }
};

const StudyMaterials = () => {
  const api = useApi();
  const { width: screenWidth } = useWindowDimensions();
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  // Function to open file/link
  const openFile = async (material: any) => {
    console.log('📂 Opening file:', material);
    
    const url = material.fileUrl || material.link;
    if (!url) {
      Alert.alert('Error', 'No file or link available');
      return;
    }

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        console.log('✅ File opened successfully');
        // Optionally record view
        if (material._id) {
          await api.recordMaterialView(material._id);
        }
      } else {
        Alert.alert('Error', 'Cannot open this file type');
      }
    } catch (error) {
      console.error('❌ Error opening file:', error);
      Alert.alert('Error', 'Failed to open file');
    }
  };
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [headingWidth, setHeadingWidth] = useState(0);
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState<any>(null);

  // Subject card scaling
  const [hoveredSubject, setHoveredSubject] = useState<string | null>(null);
  const scaleValues = useRef(
    subjects.reduce((acc, s) => {
      acc[s.id] = new Animated.Value(1);
      return acc;
    }, {} as { [key: string]: Animated.Value })
  ).current;

  // Animation values for note cards - create once for all materials
  const noteAnimValues = useRef<{ [key: string]: Animated.Value }>({}).current;

  useEffect(() => {
    // Fetch study materials
    const fetchMaterials = async () => {
      setLoading(true);
      const res = await api.getStudyMaterials();
      console.log('📚 Fetched study materials:', res);
      if (res.data) {
        setMaterials(res.data as any[]);
      } else if (res.error) {
        console.error('❌ Error fetching study materials:', res.error);
      }
      setLoading(false);
    };
    fetchMaterials();

    // Initialize socket connection
    const newSocket = io("http://172.29.95.215:5000");
    setSocket(newSocket);

    // Listen for real-time study material uploads
    newSocket.on('studyMaterialUploaded', (data) => {
      console.log('📚 New study material uploaded:', data);
      setMaterials(prev => [data.material, ...prev]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    subjects.forEach((s) => {
      Animated.timing(scaleValues[s.id], {
        toValue: hoveredSubject === s.id ? 1.06 : 1,
        duration: 220,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }).start();
    });
  }, [hoveredSubject]);

  const noteCardHeight = 80;
  const cardMargin = 16;

  let visibleCards = 2;
  if (screenWidth >= 1024) visibleCards = 4;
  else if (screenWidth >= 768) visibleCards = 3;

  const totalMargin = cardMargin * (visibleCards - 1);
  const availableWidth = screenWidth - 100 - totalMargin;
  const dynamicNoteWidth = availableWidth / visibleCards;

  const subjectCardWidth = screenWidth >= 1440 ? 360 : screenWidth >= 1024 ? 280 : 160;
  const subjectCardHeight = screenWidth >= 1440 ? 240 : screenWidth >= 1024 ? 210 : 180;
  const numColumns = 3;

  // Filter materials by selected subject
  const filteredNotes = selectedSubject
    ? materials.filter((material) => material.subject === selectedSubject)
    : [];

  // Get recent materials (last 10)
  const recentMaterials = materials.slice(0, 10);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#1565c0" />
        <Text style={{ marginTop: 10, color: '#1565c0' }}>Loading study materials...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Recent Updates Section */}
      <View style={styles.recentContainer}>
        <View style={[styles.stickyHeadingWrapper, { left: 16 }]}>
          <View
            onLayout={(e) => setHeadingWidth(e.nativeEvent.layout.width)}
            style={styles.headingThreeLines}
          >
            <Text style={styles.premiumHeading}>Recent</Text>
            <Text style={styles.premiumHeading}>Updates</Text>
            <Text style={styles.premiumHeading}>→</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={dynamicNoteWidth + cardMargin}
          decelerationRate="fast"
          contentContainerStyle={{
            paddingLeft: headingWidth + 24,
            paddingRight: 50,
            alignItems: "center",
          }}
        >
          {recentMaterials.map((note) => {
            const isActive = note._id === activeNoteId;
            // Initialize animation value if it doesn't exist
            if (!noteAnimValues[note._id || note.id]) {
              noteAnimValues[note._id || note.id] = new Animated.Value(0);
            }
            const hoverAnim = noteAnimValues[note._id || note.id];

            const handleHoverIn = () => {
              Animated.spring(hoverAnim, {
                toValue: 1,
                friction: 8,
                tension: 180,
                useNativeDriver: true,
              }).start();
            };
            const handleHoverOut = () => {
              Animated.spring(hoverAnim, {
                toValue: 0,
                friction: 10,
                tension: 180,
                useNativeDriver: true,
              }).start();
            };

            const scale = hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] });
            const translateY = hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });
            const shadowOpacity = isActive
              ? 0.05
              : hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [1.90, 1.25] });
            const shadowRadius = isActive
              ? 18
              : hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [8, 19] });

            return (
              <Pressable
                key={note._id || note.id}
                onPress={() => {
                  setActiveNoteId(note._id);
                  openFile(note);
                }}
                onHoverIn={handleHoverIn}
                onHoverOut={handleHoverOut}
                style={{ marginRight: cardMargin }}
              >
                <Animated.View
                  style={[
                    styles.noteCard,
                    {
                      width: dynamicNoteWidth,
                      height: noteCardHeight,
                      backgroundColor: isActive ? "#e0f2ff" : "#fff",
                      borderTopLeftRadius: 16,
                      borderBottomLeftRadius: 16,
                      transform: [{ scale }, { translateY }],
                      shadowOpacity,
                      shadowRadius,
                    },
                  ]}
                >
                  <View style={styles.shadowGradient} />
                  <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
                    <Image
                      source={getFileIcon(note.title || note.fileName || 'file.pdf')}
                      style={[styles.noteIcon, { tintColor: isActive ? "#1565c0" : undefined }]}
                    />
                    <Text style={[styles.noteTitle, isActive ? styles.noteTitleActive : {}]} numberOfLines={1}>
                      {(note.title || note.fileName || 'Untitled').replace(/\.[^/.]+$/, "")}
                    </Text>
                  </View>
                  <Text style={[styles.noteSubject, isActive ? styles.noteSubjectActive : {}]} numberOfLines={1}>
                    {note.subject}
                  </Text>
                </Animated.View>
              </Pressable>
            );
          })}
        </ScrollView>
        <View
          style={[styles.leftFade, { width: headingWidth + 24, borderTopLeftRadius: 20, borderBottomLeftRadius: 20 }]}
        />
      </View>

      {/* Subjects Section */}
      <Text style={[styles.sectionHeader, styles.premiumHeading, { marginLeft: 16 }]}>
        Pick a Subject to Explore
      </Text>

      <View style={[styles.subjectContainer, { paddingHorizontal: 16 }]}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", paddingVertical: 20 }}>
          {subjects.map((item, index) => {
            const scale = scaleValues[item.id];

            const totalRows = Math.ceil(subjects.length / numColumns);
            const currentRow = Math.floor(index / numColumns) + 1;
            const itemsInLastRow = subjects.length % numColumns || numColumns;
            const isLastRow = currentRow === totalRows && itemsInLastRow !== numColumns;

            const marginLeft = isLastRow && index % numColumns === 0
              ? (screenWidth - (subjectCardWidth + 8) * itemsInLastRow) / 2
              : 4;

            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedSubject(item.name)}
                onHoverIn={() => setHoveredSubject(item.id)}
                onHoverOut={() => setHoveredSubject(null)}
                style={{ marginLeft, marginRight: 4, marginBottom: 24 }}
              >
                <Animated.View
                  style={[
                    styles.subjectCard,
                    {
                      width: subjectCardWidth,
                      height: subjectCardHeight,
                      transform: [{ scale }],
                      backgroundColor: "#fff",
                      shadowColor: "#000",
                      shadowOpacity: 0.25,
                      shadowOffset: { width: 0, height: 8 },
                      shadowRadius: 12,
                      elevation: 8,
                    },
                  ]}
                >
                  <Image source={item.image} style={styles.subjectImage} />
                  <View style={styles.overlay}>
                    <Text style={styles.overlayText}>{item.name}</Text>
                  </View>
                </Animated.View>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Notes Section */}
      {selectedSubject && (
        <View style={{ marginHorizontal: 20, marginBottom: 40 }}>
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#1565c0", marginBottom: 12 }}>
            Notes for {selectedSubject}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filteredNotes.map((note) => {
              const isActive = note._id === activeNoteId;
              // Initialize animation value if it doesn't exist
              if (!noteAnimValues[note._id || note.id]) {
                noteAnimValues[note._id || note.id] = new Animated.Value(0);
              }
              const hoverAnim = noteAnimValues[note._id || note.id];

              const handleHoverIn = () => {
                Animated.spring(hoverAnim, { toValue: 1, friction: 8, tension: 180, useNativeDriver: true }).start();
              };
              const handleHoverOut = () => {
                Animated.spring(hoverAnim, { toValue: 0, friction: 10, tension: 180, useNativeDriver: true }).start();
              };

              const scale = hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] });
              const translateY = hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });
              const shadowOpacity = isActive
                ? 0.05
                : hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [1.9, 1.25] });
              const shadowRadius = isActive
                ? 18
                : hoverAnim.interpolate({ inputRange: [0, 1], outputRange: [8, 19] });

              return (
                <Pressable
                  key={note._id || note.id}
                  onPress={() => {
                    setActiveNoteId(note._id);
                    openFile(note);
                  }}
                  onHoverIn={handleHoverIn}
                  onHoverOut={handleHoverOut}
                  style={{ marginRight: cardMargin }}
                >
                  <Animated.View
                    style={[
                      styles.noteCard,
                      {
                        width: dynamicNoteWidth,
                        height: noteCardHeight,
                        backgroundColor: isActive ? "#e0f2ff" : "#fff",
                        borderRadius: 16,
                        transform: [{ scale }, { translateY }],
                        shadowOpacity,
                        shadowRadius,
                      },
                    ]}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
                      <Image
                        source={getFileIcon(note.title || note.fileName || 'file.pdf')}
                        style={[styles.noteIcon, { tintColor: isActive ? "#1565c0" : undefined }]}
                      />
                      <Text style={[styles.noteTitle, isActive ? styles.noteTitleActive : {}]} numberOfLines={1}>
                        {(note.title || note.fileName || 'Untitled').replace(/\.[^/.]+$/, "")}
                      </Text>
                    </View>
                    <Text style={[styles.noteSubject, isActive ? styles.noteSubjectActive : {}]} numberOfLines={1}>
                      {note.subject}
                    </Text>
                  </Animated.View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e6f2ff" },
  recentContainer: {
    marginTop: 24,
    marginBottom: 24,
    position: "relative",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginLeft: 50,
    marginRight: 50,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 6,
    elevation: 4,
    overflow: "hidden",
    zIndex: 0,
  },
  stickyHeadingWrapper: {
    position: "absolute",
    top: 0,
    bottom: 0,
    justifyContent: "center",
    zIndex: 5,
    backgroundColor: "#fff",
    paddingRight: 8,
  },
  headingThreeLines: { flexDirection: "column", alignItems: "flex-start" },
  premiumHeading: { fontSize: 22, fontWeight: "700", color: "#1E3A8A", letterSpacing: 0.5 },
  leftFade: { position: "absolute", left: 0, top: 0, bottom: 0, zIndex: 4, backgroundColor: "#fff" },
  noteCard: { borderRadius: 16, padding: 8, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 6}, elevation: 9, backgroundColor: "#fff" },
  shadowGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.05)", borderRadius: 16, bottom: -4 },
  noteIcon: { width: 32, height: 32, marginRight: 6 },
  noteTitle: { fontSize: 14, fontWeight: "500", color: "#333" },
  noteTitleActive: { fontWeight: "700", color: "#1565c0" },
  noteSubject: { fontSize: 12, color: "#555", marginTop: 4, textAlign: "center" },
  noteSubjectActive: { color: "#1565c0", fontWeight: "600" },
  sectionHeader: { fontSize: 24, fontWeight: "700", marginTop: 8, marginBottom: 14, color: "#1565c0", paddingHorizontal: 43 },
  subjectContainer: { marginHorizontal: 50, backgroundColor: "#fff", borderRadius: 15, marginBottom: 40, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 3 }, shadowRadius: 5, elevation: 2 },
  subjectCard: { marginHorizontal: 43, marginTop: 30, borderRadius: 14, overflow: "hidden", alignItems: "center" },
  subjectImage: { width: "100%", height: "100%", resizeMode: "cover" },
  overlay: { position: "absolute", bottom: 0, width: "100%", paddingVertical: 8, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center" },
  overlayText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default StudyMaterials;
