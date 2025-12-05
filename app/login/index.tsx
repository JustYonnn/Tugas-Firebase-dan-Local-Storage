// app/login/index.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth } from "../../config/firebaseConfig";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = async () => {
    let valid = true;
    setEmailError("");
    setPasswordError("");
    setLoginError("");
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
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await AsyncStorage.setItem("user", JSON.stringify(user));
      Alert.alert("Login berhasil");
      router.push("../home"); // pindah halaman setelah login
    } catch (error: any) {
      let message = "Terjadi kesalahan";
      if (error && typeof error.code === 'string') {
        if (error.code === "auth/user-not-found") {
          message = "Email tidak ditemukan!";
        } else if (error.code === "auth/wrong-password") {
          message = "Password salah!";
        } else if (error.code === "auth/invalid-credential") {
          message = "Email atau password salah!";
        } else {
          message = "Email atau password tidak valid!";
        }
      } else if (error instanceof Error && error.message) {
        if (error.message.includes("user-not-found")) {
          message = "Email tidak ditemukan!";
        } else if (error.message.includes("wrong-password")) {
          message = "Password salah!";
        } else if (error.message.includes("invalid-credential")) {
          message = "Email atau password salah!";
        } else {
          message = "Email atau password tidak valid!";
        }
      } else {
        message = "Email atau password tidak valid!";
      }
      setLoginError(message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center", color: 'black' }}>Login</Text>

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

      {loginError ? (
        <Text style={{ color: 'red', fontSize: 12, marginBottom: 8, textAlign: 'center' }}>{loginError}</Text>
      ) : null}
      <Button title="Login" onPress={handleLogin} />

      <View style={{ marginTop: 20 }}>
        <Link href="../register">Belum punya akun? Register</Link>
      </View>
    </View>
  );
}
