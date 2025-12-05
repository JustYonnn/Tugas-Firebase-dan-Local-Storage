// src/screens/LoginScreen.js
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { login, register } from "../services/authService";
import { getUser } from "../services/storageService";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // jika sudah login sebelumnya (di AsyncStorage), langsung ke Home
    (async () => {
      const user = await getUser();
      if (user) {
        navigation.replace("Home");
      }
    })();
  }, []);

  const handleLogin = async () => {
    // Validasi email
    const emailRegex = /^([a-zA-Z0-9._%+-]+)@students\.[a-zA-Z]+\.ac\.id$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Email harus menggunakan domain @students.xxx.ac.id");
      return;
    }
    // Validasi password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
      Alert.alert("Password minimal 8 karakter, harus ada huruf besar, kecil, dan angka");
      return;
    }
    try {
      setLoading(true);
      await login(email, password);
      navigation.replace("Home");
    } catch (e) {
      Alert.alert("Login failed", e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    // Validasi email
    const emailRegex = /^([a-zA-Z0-9._%+-]+)@students\.[a-zA-Z]+\.ac\.id$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Email harus menggunakan domain @students.xxx.ac.id");
      return;
    }
    // Validasi password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
      Alert.alert("Password minimal 8 karakter, harus ada huruf besar, kecil, dan angka");
      return;
    }
    try {
      setLoading(true);
      await register(email, password);
      navigation.replace("Home");
    } catch (e) {
      Alert.alert("Register failed", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login / Register</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none"/>
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry/>
      {loading ? <ActivityIndicator /> : (
        <>
          <Button title="Login" onPress={handleLogin} />
          <View style={{height:10}}/>
          <Button title="Register" onPress={handleRegister} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, justifyContent:'center', padding:20},
  title: {fontSize:20, marginBottom:20, textAlign:'center'},
  input: {borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:6}
});
