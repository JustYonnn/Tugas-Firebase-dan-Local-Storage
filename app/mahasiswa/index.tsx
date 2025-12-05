// halaman mahasiswa 
import { addDoc, collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";
import { db } from "../../config/firebaseConfig";

export default function MahasiswaPage() {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [data, setData] = useState<any[]>([]);

  // Tambah data ke Firestore
  const handleAdd = async () => {
    if (!nama || !nim) {
      alert("Isi semua data!");
      return;
    }
    // Validasi NIM
    const nimRegex = /^\d{14}$/;
    if (!nimRegex.test(nim)) {
      alert("NIM harus 14 digit angka");
      return;
    }
    try {
      await addDoc(collection(db, "mahasiswa"), { nama, nim });
      alert("Data disimpan!");
      setNama("");
      setNim("");
      fetchData(); // refresh setelah tambah
    } catch (e) {
      if (e instanceof Error) {
        alert("Gagal: " + e.message);
      } else {
        alert("Gagal: " + String(e));
      }
    }
  };

  // Ambil data dari Firestore
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "mahasiswa"));
    const result: any[] = [];
    querySnapshot.forEach((doc) => {
      result.push({ id: doc.id, ...doc.data() });
    });
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>
        Data Mahasiswa
      </Text>

      <TextInput
        placeholder="Nama"
        value={nama}
        onChangeText={setNama}
        style={{ borderWidth: 1, marginVertical: 8, padding: 10 }}
      />
      <TextInput
        placeholder="NIM"
        value={nim}
        onChangeText={setNim}
        style={{ borderWidth: 1, marginVertical: 8, padding: 10 }}
      />

      <Button title="Simpan Data" onPress={handleAdd} />

      {/* Tampilkan Data */}
      <FlatList
        style={{ marginTop: 20 }}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>Nama: {item.nama}</Text>
            <Text>NIM: {item.nim}</Text>
          </View>
        )}
      />
    </View>
  );
}
