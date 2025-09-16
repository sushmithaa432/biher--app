import React, { useState, useRef } from "react";
import { View, TextInput, Text, TouchableOpacity, Animated, StyleSheet, FlatList } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [usernameFocused, setUsernameFocused] = useState(false);

  const suggestions = ["student", "faculty"];
  const router = useRouter();
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const handleLogin = () => {
    if (username === "student" && password === "1234") {
      router.replace("/studentDashboard");
    } else if (username === "faculty" && password === "4321") {
      router.replace("/facultyDashboard");
    } else {
      setError(true);
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -6, duration: 100, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
      ]).start();
    }
  };

  const filteredSuggestions = suggestions.filter(s =>
    s.toLowerCase().includes(username.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={(text) => setUsername(text)}
          onFocus={() => setUsernameFocused(true)}
          onBlur={() => setTimeout(() => setUsernameFocused(false), 200)}
        />
        {usernameFocused && filteredSuggestions.length > 0 && (
          <FlatList
            keyboardShouldPersistTaps="handled"
            data={filteredSuggestions}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  setUsername(item);
                  setUsernameFocused(false);
                }}
              >
                <Text style={styles.suggestion}>{item}</Text>
              </TouchableOpacity>
            )}
            style={styles.suggestionContainer}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error && <Text style={styles.error}>Invalid username or password</Text>}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#f0f0f0" },
  input: { width: 300, height: 50, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, paddingHorizontal: 10, marginVertical: 10, backgroundColor: "#fff" },
  button: { backgroundColor: "#007bff", paddingVertical: 15, borderRadius: 8, marginTop: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 18 },
  error: { color: "red", marginVertical: 5, textAlign: "center" },
  suggestionContainer: { backgroundColor: "#e0e0e0", borderRadius: 5, maxHeight: 100, marginBottom: 5 },
  suggestion: { padding: 10 },
});

