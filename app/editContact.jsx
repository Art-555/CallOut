/**
 * editContact.tsx
 * 
 * This file contains the EditContact component which allows users to edit an existing contact.
 * It retrieves the contact ID from the URL parameters, loads the contact data from Firestore,
 * and provides a form to update the contact's name.
 */

import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebaseConfig";

export default function EditContact() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // removed type annotation
  const [name, setName] = useState("");

  useEffect(() => {
    const loadContact = async () => {
      if (!auth.currentUser || !id) return;
      const ref = doc(db, "users/" + auth.currentUser.uid + "/contacts/" + id);
      const snap = await getDoc(ref);
      if (snap.exists()) setName(snap.data().name);
    };
    loadContact();
  }, [id]);

  const handleUpdate = async () => {
    if (!auth.currentUser || !id) return;
    try {
      const ref = doc(db, "users/" + auth.currentUser.uid + "/contacts/" + id);
      await updateDoc(ref, { name });
      Alert.alert("Updated", "Contact updated!");
      router.back();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center", backgroundColor: "#F5F5F5" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#333" }}>Edit Contact</Text>
      <Text style={{ fontWeight: "bold", color: "#333", marginBottom: 5 }}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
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
        onPress={handleUpdate}
        style={{
          backgroundColor: "#FF5252",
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
        <Text style={{ color: "#fff", fontWeight: "bold" }}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}
