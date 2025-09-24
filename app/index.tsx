import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, FlatList } from "react-native";
import { Stack, useRouter } from "expo-router";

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
    // show all usernames when box focused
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

    // ✅ password correct → navigate
    if (user.username === "faculty") {
      router.push("/facultyDashboard");
    } else if (user.username === "student") {
      router.push("/studentDashboard");
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require("../assets/clg_logo.jpg")} resizeMode={'cover'} />

      <Text style={styles.title}>Login</Text>

      {/* Username Input */}
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={handleUsernameChange}
        onFocus={handleFocus}
      />

      {/* Suggestions Dropdown */}
      {filteredUsers.length > 0 && (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item}
          style={styles.dropdown}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => selectSuggestion(item)} style={styles.dropdownItem}>
              <Text style={styles.dropdownText}>{item}</Text>
            </TouchableOpacity>
          )}
        />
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
  );
}

export function LoginScreenLayout() {
  return <Stack.Screen options={{ headerShown: false }} />;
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
    resizeMode: "contain",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#f9f9f9",
  },
  dropdown: {
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
    maxHeight: 120,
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
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
