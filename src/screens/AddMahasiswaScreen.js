// src/screens/AddMahasiswaScreen.js
import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";
import { addMahasiswa } from "../services/firestoreService";

export default function AddMahasiswaScreen({ navigation }) {
  const [npm, setNpm] = useState("");
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [angkatan, setAngkatan] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    if (!npm || !nama) {
      Alert.alert("Isi NPM dan Nama minimal");
      return;
    }
    // Validasi NPM/NIM
    const nimRegex = /^\d{14}$/;
    if (!nimRegex.test(npm)) {
      Alert.alert("NPM/NIM harus 14 digit angka");
      return;
    }
    // Validasi email jika diisi
    if (email) {
      const emailRegex = /^([a-zA-Z0-9._%+-]+)@students\.[a-zA-Z]+\.ac\.id$/;
      if (!emailRegex.test(email)) {
        Alert.alert("Email harus menggunakan domain @students.xxx.ac.id");
        return;
      }
    }
    try {
      await addMahasiswa({ npm, nama, jurusan, angkatan, email });
      Alert.alert("Sukses", "Mahasiswa ditambahkan");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Gagal", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="NPM" value={npm} onChangeText={setNpm} style={styles.input}/>
      <TextInput placeholder="Nama" value={nama} onChangeText={setNama} style={styles.input}/>
      <TextInput placeholder="Jurusan" value={jurusan} onChangeText={setJurusan} style={styles.input}/>
      <TextInput placeholder="Angkatan" value={angkatan} onChangeText={setAngkatan} style={styles.input}/>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address"/>
      <Button title="Simpan" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, padding:16},
  input: {borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:6}
});
