import { Link, useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth } from "../../config/firebaseConfig";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleRegister = async () => {
    let valid = true;
    setEmailError("");
    setPasswordError("");
    const emailRegex = /^([a-zA-Z0-9._%+-]+)@students\.[a-zA-Z]+\.ac\.id$/;
    if (!emailRegex.test(email)) {
      setEmailError("Email harus menggunakan domain @students.xxx.ac.id");
      valid = false;
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
      setPasswordError("Password minimal 8 karakter, harus ada huruf besar, kecil, dan angka");
      valid = false;
    }
    if (!valid) return;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Berhasil daftar!");
      router.push("../login"); // pindah ke login setelah daftar
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center", color: 'black' }}>Register</Text>

      <Text style={{ color: 'black', marginBottom: 4 }}>Email</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginVertical: 4 }}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      {emailError ? (
        <Text style={{ color: 'red', fontSize: 12, marginBottom: 4 }}>{emailError}</Text>
      ) : null}

      <Text style={{ color: 'black', marginBottom: 4 }}>Password</Text>
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginVertical: 4 }}
      />
      {passwordError ? (
        <Text style={{ color: 'red', fontSize: 12, marginBottom: 4 }}>{passwordError}</Text>
      ) : null}

      <Button title="Register" onPress={handleRegister} />

      <View style={{ marginTop: 20 }}>
        <Link href="../login">Sudah punya akun? Login</Link>
      </View>
    </View>
  );
}
