/**
 * login.tsx
 * 
 * This file contains the Login component which handles user authentication.
 * It includes input fields for email and password, and a login button that uses Firebase Auth
 * to sign in the user. It also provides a button to navigate to the signup screen.
 */

import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth } from "../firebaseConfig";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/dashboard");
    } catch (error) {
      Alert.alert("Login failed", error.message);
    }
  };

  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center", backgroundColor: "#F5F5F5" }}>
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "#FF5252", textAlign: "center", marginBottom: 30 }}>CallOut</Text>
      <Text style={{ fontWeight: "bold", color: "#333", marginBottom: 5 }}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: 1 },
          shadowRadius: 2,
          elevation: 1,
        }}
      />
      <Text style={{ fontWeight: "bold", color: "#333", marginBottom: 5 }}>Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: 1 },
          shadowRadius: 2,
          elevation: 1,
        }}
      />
      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: "#FF5252",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 16,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => router.push("/signup")}
        style={{
          backgroundColor: "#fff",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <Text style={{ color: "#333", fontWeight: "bold" }}>No account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}
