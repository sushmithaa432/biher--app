import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Announcements = () => {
  const [announcements, setAnnouncements] = useState<
    { id: string; title: string; content: string; date: string }[]
  >([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load announcements from AsyncStorage
  const loadAnnouncements = async () => {
    try {
      const data = await AsyncStorage.getItem("announcements");
      if (data) {
        setAnnouncements(JSON.parse(data));
      } else {
        setAnnouncements([]);
      }
    } catch (error) {
      console.log("Error loading announcements:", error);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  // Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadAnnouncements();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📢 Announcements</Text>

      {announcements.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require("../../assets/no data.json")}
            style={styles.emptyImage}
          />
          <Text style={styles.emptyText}>No announcements yet</Text>
        </View>
      ) : (
        <FlatList
          data={announcements}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.content}>{item.content}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          )}
        />
      )}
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
  title: { fontSize: 16, fontWeight: "bold", color: "#000" },
  content: { fontSize: 14, color: "#444", marginTop: 5 },
  date: {
    fontSize: 12,
    color: "#888",
    marginTop: 8,
    textAlign: "right",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  emptyImage: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    opacity: 0.7,
  },
  emptyText: {
    fontSize: 15,
    color: "#777",
    marginTop: 10,
    fontStyle: "italic",
  },
});

export default Announcements;
