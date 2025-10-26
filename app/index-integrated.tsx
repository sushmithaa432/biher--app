import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import APIService from "../scripts/apiService";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sample suggestions
  const suggestions = ["student", "faculty"];

  useEffect(() => {
    checkIfLoggedIn();
  }, []);

  const checkIfLoggedIn = async () => {
    try {
      const token = await AsyncStorage.getItem("authToken");
      const userType = await AsyncStorage.getItem("userType");
      if (token && userType) {
        if (userType === "faculty") {
          router.push("/facultyDashboard");
        } else {
          router.push("/studentdashboard/studentDashboard");
        }
      }
    } catch (err) {
      console.log("Not logged in");
    }
  };

  const handleFocus = () => {
    setFilteredUsers(suggestions);
  };

  const handleUsernameChange = (text: string) => {
    setUsername(text);
    setError("");
    if (text.length > 0) {
      const filtered = suggestions.filter((u) => u.toLowerCase().startsWith(text.toLowerCase()));
      setFilteredUsers(filtered);
    } else {
      setFilteredUsers(suggestions);
    }
  };

  const selectSuggestion = (name: string) => {
    setUsername(name);
    setFilteredUsers([]);
  };

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await APIService.login(username, password);

      if (result.success) {
        const userData = result.data.user;

        // Save authentication data
        await AsyncStorage.setItem("authToken", result.data.token);
        await AsyncStorage.setItem("userType", userData.userType);
        await AsyncStorage.setItem("userId", userData.id);
        await AsyncStorage.setItem("userName", userData.username);
        await AsyncStorage.setItem("userEmail", userData.email);

        // Navigate to appropriate dashboard
        if (userData.userType === "faculty") {
          router.push("/facultyDashboard");
        } else if (userData.userType === "student") {
          router.push("/studentdashboard/studentDashboard");
        }
      } else {
        setError(result.error || "Login failed");
        Alert.alert("Login Error", result.error || "Invalid credentials");
      }
    } catch (err: any) {
      setError("Network error. Please check your connection.");
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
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
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={handleUsernameChange}
          onFocus={handleFocus}
          editable={!loading}
        />

        {/* Suggestions Dropdown */}
        {filteredUsers.length > 0 && (
          <View style={styles.dropdownContainer}>
            <FlatList
              data={filteredUsers}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => selectSuggestion(item)}
                  style={styles.dropdownItem}
                  disabled={loading}
                >
                  <Text style={styles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* Password Input */}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setError("");
          }}
          editable={!loading}
        />

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Info Text */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Test Credentials:</Text>
          <Text style={styles.infoText}>Student: student / 4321</Text>
          <Text style={styles.infoText}>Faculty: faculty / 1234</Text>
        </View>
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
    width: "80%",
    maxWidth: 400,
  },
  label: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#f9f9f9",
    marginBottom: 15,
  },
  dropdownContainer: {
    position: "absolute",
    top: 85,
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    maxHeight: 120,
    zIndex: 10,
    elevation: 5,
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
  errorText: {
    color: "#d32f2f",
    marginBottom: 12,
    fontSize: 14,
  },
  button: {
    width: "100%",
    backgroundColor: "#007AFF",
    padding: 16,
    marginTop: 20,
    borderRadius: 12,
    alignItems: "center",
    minHeight: 50,
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  infoBox: {
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  infoTitle: {
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  infoText: {
    color: "#666",
    fontSize: 13,
    marginBottom: 4,
  },
});
