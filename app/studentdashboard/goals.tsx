// app/WeeklyGoalsProfessional.tsx
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Animated,
  ScrollView,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Swipeable } from "react-native-gesture-handler";
import LottieView from "lottie-react-native";

type Goal = { id: string; title: string; completed: boolean };
type Star = { position: number; completed: boolean; scale: Animated.Value; glow: Animated.Value };

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function WeeklyGoalsProfessional() {
  const [goals, setGoals] = useState<Record<string, Goal[]>>({});
  const [newGoal, setNewGoal] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [celebrate, setCelebrate] = useState(false);
  const [stars, setStars] = useState<Star[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const confettiAnim = useRef<LottieView>(null);

  const dateKey = (date: Date) => date.toISOString().split("T")[0];

  const motivationTips = [
    "Keep pushing! 💪",
    "You got this! 🌟",
    "Another goal awaits! 🚀",
    "Small steps, big results! ✨",
    "Great progress! 🔥",
    "Almost there! 🏃‍♂️",
  ];

  // Load goals from storage
  useEffect(() => {
    AsyncStorage.getItem("weeklyGoals").then((data) => {
      if (data) setGoals(JSON.parse(data));
    });
  }, []);

  const dayGoals = goals[dateKey(selectedDate)] || [];
  const totalCount = dayGoals.length;
  const completedCount = dayGoals.filter((g) => g.completed).length;

  // Initialize stars
  useEffect(() => {
    if (dayGoals.length <= 1) {
      setStars([]);
      return;
    }
    const step = 1 / dayGoals.length;
    const newStars: Star[] = [];
    for (let i = 1; i < dayGoals.length; i++) {
      newStars.push({
        position: step * i,
        completed: dayGoals[i - 1]?.completed || false,
        scale: new Animated.Value(1),
        glow: new Animated.Value(dayGoals[i - 1]?.completed ? 1 : 0),
      });
    }
    setStars(newStars);
  }, [dayGoals]);

  // Animate stars safely
  useEffect(() => {
    stars.forEach((s) => {
      if (!s.scale) return; // safety check
      if (s.completed) {
        Animated.sequence([
          Animated.spring(s.scale, { toValue: 1.6, friction: 3, useNativeDriver: true }),
          Animated.spring(s.scale, { toValue: 1, friction: 3, useNativeDriver: true }),
          Animated.loop(
            Animated.sequence([
              Animated.timing(s.glow, { toValue: 1, duration: 800, useNativeDriver: false }),
              Animated.timing(s.glow, { toValue: 0, duration: 800, useNativeDriver: false }),
            ])
          ),
        ]).start();
      } else {
        Animated.loop(
          Animated.sequence([
            Animated.timing(s.scale, { toValue: 1.2, duration: 600, useNativeDriver: true }),
            Animated.timing(s.scale, { toValue: 1, duration: 600, useNativeDriver: true }),
          ])
        ).start();
      }
    });
  }, [stars]);

  const getWeekWindow = () => {
    const window = [];
    const today = new Date();
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
      window.push({ date: d, dayName });
    }
    return window;
  };
  const weekWindow = getWeekWindow();

  const addGoal = () => {
    if (!newGoal.trim()) return;
    const goal: Goal = { id: Date.now().toString(), title: newGoal.trim(), completed: false };
    const updated = [goal, ...(dayGoals || [])];
    setGoals({ ...goals, [dateKey(selectedDate)]: updated });
    setNewGoal("");
  };

  const toggleComplete = (id: string) => {
    const updatedGoals = dayGoals.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g));
    setGoals({ ...goals, [dateKey(selectedDate)]: updatedGoals });

    // Update star animation
    const completedIndex = updatedGoals.findIndex((g) => g.id === id && g.completed);
    if (completedIndex !== -1 && stars[completedIndex]) {
      stars[completedIndex].completed = true;
      Animated.sequence([
        Animated.spring(stars[completedIndex].scale, { toValue: 1.6, friction: 3, useNativeDriver: true }),
        Animated.spring(stars[completedIndex].scale, { toValue: 1, friction: 3, useNativeDriver: true }),
      ]).start();
      setStars([...stars]);
    }

    // Celebrate if all goals completed today
    const isToday = dateKey(selectedDate) === dateKey(new Date());
    if (isToday && updatedGoals.every((g) => g.completed) && updatedGoals.length > 0) {
      setCelebrate(true);
    }
  };

  const startEditing = (id: string) => setEditingId(id);
  const stopEditing = () => setEditingId(null);

  // Motivational text
  let motivateText = "";
  if (totalCount > 0 && dateKey(selectedDate) === dateKey(new Date())) {
    if (completedCount === totalCount) {
      motivateText = "🏆 Victory! All goals conquered!";
    } else {
      motivateText = motivationTips[Math.floor(Math.random() * motivationTips.length)];
    }
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Confetti */}
      {celebrate && (
        <View style={styles.confettiOverlay} pointerEvents="none">
          <LottieView
            ref={confettiAnim}
            source={require("../../assets/Confetti.json")}
            autoPlay
            loop={false}
            onAnimationFinish={() => setCelebrate(false)}
            style={{ width: "100%", height: "100%" }}
          />
        </View>
      )}

      <ScrollView style={styles.container}>
        {/* Week Window */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
          {weekWindow.map(({ date, dayName }) => {
            const todayKey = dateKey(date);
            const isSelected = todayKey === dateKey(selectedDate);
            const isToday = todayKey === dateKey(new Date());
            return (
              <TouchableOpacity
                key={todayKey}
                style={[
                  styles.dayTab,
                  isSelected && styles.selectedDay,
                  isToday && { borderColor: "#ff9800", borderWidth: 2 },
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>{dayName}</Text>
                <Text style={[styles.dateText, isSelected && styles.selectedDayText]}>
                  {date.getDate()}/{date.getMonth() + 1}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {motivateText ? <Text style={styles.motivateText}>{motivateText}</Text> : null}

        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBackground}>
            <Animated.View style={[styles.progressBarFill, { width: `${(completedCount / totalCount) * 100}%` }]} />
            {stars && stars.length > 0 && stars.map((s, i) => (
              <View
                key={i}
                style={{
                  position: "absolute",
                  left: `${s.position * 100}%`,
                  transform: [{ translateX: -12 }],
                  height: "100%",
                  justifyContent: "center",
                }}
              >
                <Animated.Text
                  style={{
                    fontSize: 18,
                    color: s.completed ? "gold" : "#bbb",
                    transform: [{ scale: s.scale }],
                    textShadowColor:
                      s.completed && s.glow
                        ? s.glow.interpolate({
                            inputRange: [0, 1],
                            outputRange: ["gold", "orange"],
                          })
                        : "transparent",
                    textShadowRadius: s.completed ? 10 : 0,
                  }}
                >
                  ⭐
                </Animated.Text>
              </View>
            ))}
          </View>
        </View>

        {/* Add Goal */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder={`Add goal for ${selectedDate.toDateString()}`}
            value={newGoal}
            onChangeText={setNewGoal}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addGoal}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Goals List */}
        <FlatList
          data={dayGoals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isEditing = editingId === item.id;
            const renderRightActions = () => (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() =>
                  setGoals({
                    ...goals,
                    [dateKey(selectedDate)]: dayGoals.filter((g) => g.id !== item.id),
                  })
                }
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>Delete</Text>
              </TouchableOpacity>
            );
            return (
              <Swipeable renderRightActions={renderRightActions}>
                <View style={[styles.goalCard, item.completed && { backgroundColor: "#e0e0e0" }]}>
                  <View style={styles.goalRow}>
                    {isEditing ? (
                      <TextInput
                        style={{ flex: 1, marginRight: 10 }}
                        defaultValue={item.title}
                        onSubmitEditing={(e) => {
                          const updated = dayGoals.map((g) =>
                            g.id === item.id ? { ...g, title: e.nativeEvent.text } : g
                          );
                          setGoals({ ...goals, [dateKey(selectedDate)]: updated });
                          stopEditing();
                        }}
                        onBlur={stopEditing}
                      />
                    ) : (
                      <>
                        <Text
                          style={[
                            styles.goalText,
                            item.completed && { textDecorationLine: "line-through", color: "#555" },
                          ]}
                        >
                          {item.title}
                        </Text>
                        <View style={{ flexDirection: "row" }}>
                          <TouchableOpacity onPress={() => toggleComplete(item.id)}>
                            <Text style={{ fontSize: 18, marginRight: 10 }}>
                              {item.completed ? "✅" : "⬜"}
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => startEditing(item.id)}>
                            <Text style={{ fontSize: 18 }}>✏️</Text>
                          </TouchableOpacity>
                        </View>
                      </>
                    )}
                  </View>
                </View>
              </Swipeable>
            );
          }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f4f7" },
  dayTab: { padding: 10, borderRadius: 20, borderWidth: 1, borderColor: "#ccc", width: 150, marginHorizontal: 45, alignItems: "center" },
  selectedDay: { backgroundColor: "#673ab7" },
  dayText: { fontWeight: "bold", color: "#000" },
  selectedDayText: { color: "#fff" },
  dateText: { fontSize: 12, color: "#555" },
  progressContainer: { marginBottom: 30, marginTop: 15, alignItems: "center", marginHorizontal: 30 },
  progressBarBackground: { width: "100%", height: 19, backgroundColor: "#ddd", borderRadius: 12, overflow: "hidden", position: "relative" },
  progressBarFill: { height: "100%", backgroundColor: "green", borderRadius: 12 },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 12, padding: 10, backgroundColor: "#fff", marginHorizontal: 30 },
  addBtn: { backgroundColor: "#673ab7", padding: 10, borderRadius: 12, marginLeft: 5, marginHorizontal: 30 },
  addBtnText: { color: "#fff", fontWeight: "bold" },
  goalCard: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginVertical: 6, elevation: 2, marginHorizontal: 30 },
  goalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  goalText: { fontSize: 16, fontWeight: "500" },
  deleteBtn: { backgroundColor: "tomato", justifyContent: "center", alignItems: "center", width: 80, borderRadius: 15 },
  confettiOverlay: { position: "absolute", top: 0, left: 0, width: screenWidth, height: screenHeight, zIndex: 999 },
  motivateText: { fontSize: 16, fontWeight: "bold", color: "#673ab7", marginBottom: 10, marginTop: 20, textAlign: "center" },
});
