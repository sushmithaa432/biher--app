import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { io } from "socket.io-client";
import useApi from "../../scripts/UseApi";

const sampleAnnouncements = [
  {
    id: "1",
    faculty: "Dr. S. Ramesh Kumar",
    title: "Semester Exam Schedule Released",
    content:
      "The exam schedule for the current semester has been released. Please check your emails or the university portal for details.",
    date: "2025-10-21",
  },
  {
    id: "2",
    faculty: "Prof. M. Anitha",
    title: "New Course Material Uploaded",
    content:
      "Study materials for 'Data Structures' have been uploaded in the Study Materials section. Make sure to download them before the next class.",
    date: "2025-10-19",
  },
  {
    id: "3",
    faculty: "Dr. K. Venkatesh",
    title: "Holiday Notification",
    content:
      "The university will remain closed on 24th October 2025 due to a public holiday.",
    date: "2025-10-18",
  },
];

const Announcements = () => {
  const api = useApi();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    // Fetch initial announcements
    const fetchAnnouncements = async () => {
      const res = await api.getStudentAnnouncements();
      console.log('📢 Fetched announcements:', res);
      if (res.data) {
        setAnnouncements(res.data as any[]);
      } else if (res.error) {
        console.error('❌ Error fetching announcements:', res.error);
      }
    };
    fetchAnnouncements();

    // Initialize socket connection
    const newSocket = io("http://172.29.95.215:5000");
    setSocket(newSocket);

    // Listen for real-time announcements
    newSocket.on('announcementCreated', (data) => {
      console.log('📢 New announcement received:', data);
      setAnnouncements(prev => [data.announcement, ...prev]);
    });

    newSocket.on('announcementUpdated', (data) => {
      console.log('📢 Announcement updated:', data);
      setAnnouncements(prev =>
        prev.map(ann => ann._id === data.announcement._id ? data.announcement : ann)
      );
    });

    newSocket.on('announcementDeleted', (data) => {
      console.log('📢 Announcement deleted:', data);
      setAnnouncements(prev => prev.filter(ann => ann._id !== data.announcementId));
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const isRecent = (dateStr: string) => {
    const today = new Date();
    const annDate = new Date(dateStr);
    const diffTime = today.getTime() - annDate.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);
    return diffDays <= 3;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📢 Announcements</Text>

      <FlatList
        data={announcements.length > 0 ? announcements : sampleAnnouncements}
        keyExtractor={(item) => item._id || item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.title}>📢 {item.title}</Text>
              {isRecent(item.createdAt ? new Date(item.createdAt).toISOString().split('T')[0] : item.date) && <Text style={styles.newBadge}>NEW</Text>}
            </View>
            <Text style={styles.faculty}>From: {item.facultyId?.name || item.faculty}</Text>
            <Text style={styles.content}>{item.message || item.content}</Text>
            <Text style={styles.date}>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : item.date}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fb", padding: 10 },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
    color: "#0758af",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  newBadge: {
    color: "#fff",
    backgroundColor: "#ff5252",
    fontSize: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  faculty: { fontSize: 13, fontWeight: "600", color: "#1976d2", marginTop: 4 },
  title: { fontSize: 16, fontWeight: "bold", color: "#000" },
  content: { fontSize: 14, color: "#444", marginTop: 6 },
  date: { fontSize: 12, color: "#888", marginTop: 8, textAlign: "right" },
});

export default Announcements;
