/**
 * index.tsx
 * 
 * This file contains the Index component which is the entry point of the app.
 * It listens to the authentication state changes using Firebase Auth.
 * If the user is authenticated, it redirects to the dashboard; otherwise, to the login screen.
 */

import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { auth } from "../firebaseConfig";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    });
    return unsubscribe;
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F5F5F5" }}>
      <ActivityIndicator size="large" color="#FF5252" />
    </View>
  );
}
