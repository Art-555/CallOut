/**
 * contacts.tsx
 * 
 * This file contains the Contacts component which displays a list of the user's contacts.
 * It fetches contacts from Firestore under the current user's contacts collection.
 * Users can add new contacts, edit existing ones, or delete contacts from the list.
 */

import { useRouter } from "expo-router";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebaseConfig";

export default function Contacts() {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    if (!auth.currentUser) return;
    const snapshot = await getDocs(
      collection(db, "users/" + auth.currentUser.uid + "/contacts")
    );
    setContacts(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        uid: doc.data().uid,
        email: doc.data().email,
        name: doc.data().name,
      }))
    );
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleDelete = async (id) => {
    if (!auth.currentUser) return;
    await deleteDoc(doc(db, "users/" + auth.currentUser.uid + "/contacts/" + id));
    loadContacts();
  };

  return (
    <FlatList
      data={contacts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View
          style={{
            marginBottom: 16,
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 12,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 15, color: "#333" }}>
            {item.name}
          </Text>
          <Text style={{ color: "#888", marginBottom: 8 }}>{item.email}</Text>

          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              onPress={() => handleDelete(item.id)}
              style={{
                padding: 12,
                backgroundColor: "#FF5252",
                borderRadius: 12,
                marginRight: 12,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Delete</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                router.push({ pathname: "/profile", params: { uid: item.uid } })
              }
              style={{
                padding: 12,
                backgroundColor: "#FF5252",
                borderRadius: 12,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>View Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      style={{ flex: 1, backgroundColor: "#F5F5F5" }}
      contentContainerStyle={{ minHeight: '100vh', padding: 20 }}
      ListHeaderComponent={
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              padding: 16,
              backgroundColor: "#fff",
              borderRadius: 12,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowOffset: { width: 0, height: 2 },
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Text style={{ fontWeight: "bold", color: "#333" }}>← Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/addContact")}
            style={{
              padding: 16,
              backgroundColor: "#FF5252",
              borderRadius: 12,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowOffset: { width: 0, height: 2 },
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Text style={{ fontWeight: "bold", color: "#fff" }}>+ Add Contact</Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
}
