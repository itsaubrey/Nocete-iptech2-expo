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
  onCreateAccount: () => void;
};

export default function LoginScreen({ onCreateAccount }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert("Error", "Please fill in all fields.");
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: password.trim(),
  });

  if (error) {
    Alert.alert("Login failed", error.message);
    console.log("Login error:", error.message);
    return;
  }

  Alert.alert("Success", "Logged in successfully!");
  console.log("Logged in user:", data.user?.email);
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Things I Learned Today</Text>
      <Text style={styles.subtitle}>Login to continue learning</Text>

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

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onCreateAccount}>
        <Text style={styles.createAccount}>
          Don’t have an account? Create account
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#F7F7F7" },
  title: { fontSize: 28, fontWeight: "bold", color: "#7A1F2B", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 15, color: "#666", textAlign: "center", marginBottom: 30 },
  input: { backgroundColor: "#fff", borderRadius: 10, padding: 14, marginBottom: 15, borderWidth: 1, borderColor: "#ddd" },
  passwordBox: { backgroundColor: "#fff", borderRadius: 10, paddingHorizontal: 14, marginBottom: 15, borderWidth: 1, borderColor: "#ddd", flexDirection: "row", alignItems: "center" },
  passwordInput: { flex: 1, paddingVertical: 14 },
  showText: { color: "#7A1F2B", fontWeight: "bold", marginLeft: 10 },
  button: { backgroundColor: "#7A1F2B", padding: 15, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  createAccount: { marginTop: 20, textAlign: "center", color: "#7A1F2B", fontWeight: "600" },
});