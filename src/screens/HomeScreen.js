// src/screens/HomeScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from "react-native";
import { getMahasiswaList } from "../services/firestoreService";
import { logout } from "../services/authService";

export default function HomeScreen({ navigation }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getMahasiswaList();
      setList(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', fetchData);
    fetchData();
    return unsub;
  }, [navigation]);

  const handleLogout = async () => {
    await logout();
    navigation.replace("Login");
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nama}>{item.nama} ({item.npm})</Text>
      <Text>{item.jurusan} • {item.angkatan}</Text>
      <Text>{item.email}</Text>
    </View>
  );

  return (
    <View style={{flex:1, padding:16}}>
      <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:12}}>
        <Button title="Tambah" onPress={() => navigation.navigate("AddMahasiswa")} />
        <Button title="Logout" onPress={handleLogout} />
      </View>

      {loading ? <ActivityIndicator /> : (
        <FlatList
          data={list}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ListEmptyComponent={<Text>Tidak ada data mahasiswa.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {padding:12, borderWidth:1, borderColor:'#ddd', borderRadius:8, marginBottom:8},
  nama: {fontWeight:'bold'}
});
