// src/services/authService.js
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut as firebaseSignOut } from "firebase/auth";
import { auth } from "../firebase";
import * as storage from "./storageService";

export const register = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  // simpan minimal data user
  const userData = { uid: user.uid, email: user.email };
  await storage.saveUser(userData);
  return userData;
};

export const login = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  const userData = { uid: user.uid, email: user.email };
  await storage.saveUser(userData);
  return userData;
};

export const logout = async () => {
  await firebaseSignOut(auth);
  await storage.removeUser();
};