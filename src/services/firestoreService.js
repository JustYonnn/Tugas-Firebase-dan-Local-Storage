// src/services/firestoreService.js
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const MAHASISWA_COL = "mahasiswa";

export const addMahasiswa = async ({ npm, nama, jurusan, angkatan, email }) => {
  const colRef = collection(db, MAHASISWA_COL);
  const docRef = await addDoc(colRef, { npm, nama, jurusan, angkatan, email, createdAt: new Date() });
  return docRef.id;
};

export const getMahasiswaList = async () => {
  const colRef = collection(db, MAHASISWA_COL);
  const q = query(colRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return data;
};
