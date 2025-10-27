import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import useApi from "../scripts/UseApi";

const users = [
  { username: "faculty", password: "1234" },
  { username: "student", password: "4321" },
];

export default function LoginScreen() {
  const router = useRouter();
  const { login, loading, error } = useApi();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<string[]>([]);
  const [localError, setLocalError] = useState("");

  // Check if already logged in
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");
        const userType = await AsyncStorage.getItem("userType");
        
        if (token && userType) {
          // User is already logged in, redirect to appropriate dashboard
          if (userType === "faculty") {
            router.replace("/facultyDashboard");
          } else if (userType === "student") {
            router.replace("/studentdashboard/studentDashboard");
          }
        }
      } catch (err) {
        console.error("Error checking auth status:", err);
      }
    };

    checkAuthStatus();
  }, [router]);

  const handleFocus = () => {
    setFilteredUsers(users.map((u) => u.username));
  };

  const handleUsernameChange = (text: string) => {
    setUsername(text);
    setLocalError(""); // Clear error on input change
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

  const handleLogin = async () => {
    try {
      setLocalError("");

      // Validation
      if (!username.trim()) {
        setLocalError("Please enter username");
        return;
      }

      if (!password.trim()) {
        setLocalError("Please enter password");
        return;
      }

      // Call API
      const { data, error: apiError } = await login(username, password);

      if (apiError) {
        setLocalError(apiError);
        Alert.alert("Login Failed", apiError);
        return;
      }

      if (!data) {
        setLocalError("Login failed. Please try again.");
        return;
      }

      // Login successful
      const userType = data.user.userType;
      
      if (userType === "faculty") {
        router.replace("/facultyDashboard");
      } else if (userType === "student") {
        router.replace("/studentdashboard/studentDashboard");
      } else {
        setLocalError("Unknown user type");
      }
    } catch (err: any) {
      const errorMsg = err.message || "An error occurred during login";
      setLocalError(errorMsg);
      Alert.alert("Error", errorMsg);
    }
  };

  const displayError = localError || error;

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/clg_logo_white.jpg")}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.inputContainer}>
        {/* Error Message Display */}
        {displayError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {displayError}</Text>
          </View>
        )}

        {/* Username Input */}
        <TextInput
          style={styles.input}
          placeholder="Username"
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
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setLocalError("");
          }}
          editable={!loading}
        />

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

        {/* Demo Credentials Info */}
        <View style={styles.credentialsContainer}>
          <Text style={styles.credentialsTitle}>Demo Credentials:</Text>
          <Text style={styles.credentialsText}>👤 Student: student / 4321</Text>
          <Text style={styles.credentialsText}>👨‍🏫 Faculty: faculty / 1234</Text>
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
    width: "60%",
    alignItems: "center",
  },
  errorContainer: {
    width: "100%",
    backgroundColor: "#fee",
    borderColor: "#f88",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: "#d00",
    fontSize: 14,
    fontWeight: "500",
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
    top: 70,
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    maxHeight: 120,
    zIndex: 10,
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
    justifyContent: "center",
    minHeight: 50,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  credentialsContainer: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    width: "100%",
  },
  credentialsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  credentialsText: {
    fontSize: 13,
    color: "#888",
    marginBottom: 4,
  },
});
