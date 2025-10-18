// profile.tsx

import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebaseConfig";

export default function Profile() {
  const router = useRouter();
  const params = useLocalSearchParams(); 
  const contactUid = params.uid; 

  const [email, setEmail] = useState("");
  const [medicalInfo, setMedicalInfo] = useState("");
  const [allergies, setAllergies] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [canView, setCanView] = useState(undefined); 

  const userId = contactUid || auth.currentUser?.uid;

  useEffect(() => {
    let isMounted = true;
    const loadProfile = async () => {
      if (!userId || !auth.currentUser) {
        if (isMounted) setCanView(false);
        return;
      }

      
      try {
        const ref = doc(db, "users", userId);
        const snap = await getDoc(ref, { source: 'server' });
        if (snap.exists()) {
          const data = snap.data();
          setEmail(data.email || "");
          setMedicalInfo(data.medicalInfo || "");
          setAllergies(data.allergies || "");
          setBloodType(data.bloodType || "");
        }
        if (isMounted) setCanView(true);
      } catch (e) {
        if (isMounted) setCanView(false);
      }
    };
    loadProfile();
    return () => { isMounted = false; };
  }, [userId]);

  if (canView === undefined) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading profile...</Text>
      </View>
    );
  }
  if (!canView) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "red", fontWeight: "bold" }}>Access Denied</Text>
        <Button title="Back" onPress={() => router.back()} color="#888" />
      </View>
    );
  }

  const handleSave = async () => {
    if (!userId) return;
    try {
      await setDoc(
        doc(db, "users", userId),
        { medicalInfo, allergies, email, bloodType },
        { merge: true }
      );
      Alert.alert("Success", "Profile updated!");
      setIsEditing(false);
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#F5F5F5" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#333" }}>
        {userId === auth.currentUser?.uid ? "My Profile" : "Contact Profile"}
      </Text>

      <Text style={{ marginBottom: 5, fontWeight: "bold", color: "#333" }}>Email</Text>
      <Text style={{ marginBottom: 15, color: "#333" }}>{email || (userId === auth.currentUser?.uid ? (auth.currentUser?.email || "Not set") : "Not set")}</Text>

      <Text style={{ marginBottom: 5, fontWeight: "bold", color: "#333" }}>Medical Info</Text>
      {isEditing ? (
        <TextInput
          value={medicalInfo}
          onChangeText={setMedicalInfo}
          placeholder="Enter your medical info"
          multiline
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 12,
            padding: 16,
            marginBottom: 15,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowOffset: { width: 0, height: 1 },
            shadowRadius: 2,
            elevation: 1,
          }}
        />
      ) : (
        <Text style={{ marginBottom: 15, color: "#333" }}>{medicalInfo || "Not set"}</Text>
      )}

      <Text style={{ marginBottom: 5, fontWeight: "bold", color: "#333" }}>Allergies</Text>
      {isEditing ? (
        <TextInput
          value={allergies}
          onChangeText={setAllergies}
          placeholder="Enter your allergies"
          multiline
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 12,
            padding: 16,
            marginBottom: 15,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowOffset: { width: 0, height: 1 },
            shadowRadius: 2,
            elevation: 1,
          }}
        />
      ) : (
        <Text style={{ marginBottom: 15, color: "#333" }}>{allergies || "Not set"}</Text>
      )}

      <Text style={{ marginBottom: 5, fontWeight: "bold", color: "#333" }}>Blood Type</Text>
      {isEditing ? (
        <TextInput
          value={bloodType}
          onChangeText={setBloodType}
          placeholder="e.g. O+, A-, etc."
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowOffset: { width: 0, height: 1 },
            shadowRadius: 2,
            elevation: 1,
          }}
        />
      ) : (
        <Text style={{ marginBottom: 20, color: "#333" }}>{bloodType || "Not set"}</Text>
      )}

      {userId === auth.currentUser?.uid && (
        isEditing ? (
          <TouchableOpacity
            onPress={handleSave}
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
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Save Profile</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => setIsEditing(true)}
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
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Edit Profile</Text>
          </TouchableOpacity>
        )
      )}

      <TouchableOpacity
        onPress={() => router.back()}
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
        <Text style={{ color: "#333", fontWeight: "bold" }}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
