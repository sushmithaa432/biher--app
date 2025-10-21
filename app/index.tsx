import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, FlatList } from "react-native";
import { useRouter } from "expo-router";

const users = [
  { username: "faculty", password: "1234" },
  { username: "student", password: "4321" },
];

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<string[]>([]);

  const handleFocus = () => {
    setFilteredUsers(users.map((u) => u.username));
  };

  const handleUsernameChange = (text: string) => {
    setUsername(text);
    if (text.length > 0) {
      const suggestions = users
        .map((u) => u.username)
        .filter((u) => u.toLowerCase().startsWith(text.toLowerCase()));
      setFilteredUsers(suggestions);
    } else {
      setFilteredUsers(users.map((u) => u.username));
    }
  };

  const selectSuggestion = (name: string) => {
    setUsername(name);
    setFilteredUsers([]);
  };

  const handleLogin = () => {
    const user = users.find((u) => u.username === username && u.password === password);

    if (!user) {
      alert("Invalid username or password");
      return;
    }

    if (user.username === "faculty") {
      router.push("/facultyDashboard");
    } else if (user.username === "student") {
      router.push("/studentdashboard/studentDashboard");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/clg_logo_white.jpg")}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.inputContainer}>
        {/* Username Input */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={handleUsernameChange}
          onFocus={handleFocus}
        />

        {/* Suggestions Dropdown (absolute positioned) */}
        {filteredUsers.length > 0 && (
          <View style={styles.dropdownContainer}>
            <FlatList
              data={filteredUsers}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => selectSuggestion(item)} style={styles.dropdownItem}>
                  <Text style={styles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Login Button */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 40,
  },
  inputContainer: {
    width: "60%",
    alignItems: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#f9f9f9",
    marginBottom: 12,
  },
  dropdownContainer: {
    position: "absolute",
    top: 70, // just below the username input
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    maxHeight: 120,
    zIndex: 10, // make sure it overlays other elements
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
  },
  button: {
    width: "100%",
    backgroundColor: "#007AFF",
    padding: 16,
    marginTop: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
