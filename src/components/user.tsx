import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { supabase } from "../../App";

type Props = {
  onBackToLogin: () => void;
};

export default function UserScreen({ onBackToLogin }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getPasswordLevel = () => {
    if (password.length === 0) return "";
    if (password.trim().length < 6) return "Low";
    if (password.length < 10) return "Fair";
    return "Strong";
  };

  const handleRegister = async () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters.");
      return;
    }

    if (password.trim() !== confirmPassword.trim()) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
  email: email.trim().toLowerCase(),
  password: password.trim(),
});

if (error) {
  Alert.alert("Create account failed", error.message);
  console.log("Signup error:", error.message);
  return;
}

console.log("Signup data:", data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Start saving what you learned today</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.passwordBox}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          style={styles.passwordInput}
          secureTextEntry={!showPassword}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.showText}>{showPassword ? "Hide" : "Show"}</Text>
        </TouchableOpacity>
      </View>

      {password.length > 0 && (
        <Text style={styles.level}>Password level: {getPasswordLevel()}</Text>
      )}

      <View style={styles.passwordBox}>
        <TextInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={styles.passwordInput}
          secureTextEntry={!showConfirmPassword}
        />

        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
          <Text style={styles.showText}>
            {showConfirmPassword ? "Hide" : "Show"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBackToLogin}>
        <Text style={styles.loginText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#F7F7F7" },
  title: { fontSize: 28, fontWeight: "bold", color: "#7A1F2B", textAlign: "center", marginBottom: 10 },
  subtitle: { fontSize: 15, color: "#666", textAlign: "center", marginBottom: 30 },
  input: { backgroundColor: "#fff", borderRadius: 10, padding: 14, marginBottom: 15, borderWidth: 1, borderColor: "#ddd" },
  passwordBox: { backgroundColor: "#fff", borderRadius: 10, paddingHorizontal: 14, marginBottom: 12, borderWidth: 1, borderColor: "#ddd", flexDirection: "row", alignItems: "center" },
  passwordInput: { flex: 1, paddingVertical: 14 },
  showText: { color: "#7A1F2B", fontWeight: "bold", marginLeft: 10 },
  level: { color: "#7A1F2B", fontWeight: "600", marginBottom: 12 },
  button: { backgroundColor: "#7A1F2B", padding: 15, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  loginText: { marginTop: 20, textAlign: "center", color: "#7A1F2B", fontWeight: "600" },
});