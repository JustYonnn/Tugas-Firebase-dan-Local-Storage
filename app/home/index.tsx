import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Button, Pressable, Text as RNText, Text, View } from "react-native";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  const getUser = async () => {
    const userData = await AsyncStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push("../login");
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("user");
    router.push("../login");
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {user ? (
        <>
          <Text style={{ fontSize: 20 }}>Selamat datang!</Text>
          <Text>{user.email}</Text>

          <Pressable
            onPress={() => router.push("../mahasiswa")}
            style={{
              marginTop: 20,
              backgroundColor: '#1976D2',
              paddingVertical: 12,
              paddingHorizontal: 32,
              borderRadius: 8,
              minWidth: 180,
              alignItems: 'center',
            }}
          >
            <RNText style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>
              Lihat Data Mahasiswa
            </RNText>
          </Pressable>

          <Button title="Logout" onPress={logout} />
        </>
      ) : (
        <Text>Loading...</Text>
      )}
    </View>
  );
}
