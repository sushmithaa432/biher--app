import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
export default function LoginScreen() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Use your backend IP and port
  const API_URL = "http://172.29.95.215:5000/api/auth/login";

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Missing Fields", "Please enter both username and password");
      return;
    }
    try {
      setLoading(true);

      const response = await axios.post<
        { token: string; user: { userType: string; username: string } }
      >(
        API_URL,
        { username, password },
        { timeout: 5000 }
      );

      const { token, user } = response.data;

      // Store login details
      await AsyncStorage.setItem("authToken", token);
      await AsyncStorage.setItem("userType", user.userType);
      await AsyncStorage.setItem("username", user.username);

      Alert.alert("Login Successful", `Welcome ${user.username}!`);

      // Redirect based on user type
      if (user.userType === "student") {
        router.replace("/studentdashboard/studentDashboard");
      } else if (user.userType === "faculty") {
        router.replace("/facultyDashboard");
      } else {
        Alert.alert("Error", "Unknown user type.");
      }
    } catch (err: any) {
      const message =
        err.response?.data?.error || "Invalid username or password";
      Alert.alert("Login Failed", message);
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

      
      
      
      {/* Username Input */}
      <TextInput
        placeholder="Username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
        autoCapitalize="none"
      />

      {/* Password Input */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      {/* Login Button */}
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* Demo Credentials */}
      <View style={styles.credentials}>
        <Text style={styles.demoTitle}>Demo Credentials</Text>
        <Text style={styles.demoText}>🎓 Student → student1 / password123</Text>
        <Text style={styles.demoText}>👨‍🏫 Faculty → faculty1 / password123</Text>
      </View>
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#007AFF",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 25,
  },
  input: {
    width: "85%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    elevation: 1,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 10,
    marginTop: 5,
    elevation: 3,
  },
  buttonDisabled: {
    backgroundColor: "#999",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  credentials: {
    marginTop: 40,
    alignItems: "center",
  },
  demoTitle: {
    fontWeight: "600",
    color: "#333",
    fontSize: 15,
    marginBottom: 6,
  },
  demoText: {
    color: "#666",
    fontSize: 14,
    marginBottom: 3,
  },
});
