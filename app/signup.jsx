/**
 * signup.tsx
 * 
 * This file contains the Signup component for user registration.
 * It includes input fields for email and password, and a signup button that creates a new user
 * account using Firebase Auth. Upon success, it alerts the user and navigates to the login screen.
 */

import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebaseConfig";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      // Create account in Firebase Auth
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      // Create Firestore document for the user
      await setDoc(doc(db, "users", userCred.user.uid), {
        uid: userCred.user.uid,   // store uid for reference
        email: userCred.user.email,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Account created!");
      router.replace("/login");
    } catch (error) {
      Alert.alert("Signup failed", error.message);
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
        onPress={handleSignup}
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
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => router.push("/login")}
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
        <Text style={{ color: "#333", fontWeight: "bold" }}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}
