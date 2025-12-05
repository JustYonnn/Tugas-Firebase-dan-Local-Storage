// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC54oTyEZNfm9gMsT765xrlM82WVXaiH54",
  authDomain: "proyekpbp-f246d.firebaseapp.com",
  projectId: "proyekpbp-f246d",
  storageBucket: "proyekpbp-f246d.firebasestorage.app",
  messagingSenderId: "514820252488",
  appId: "1:514820252488:web:7d8a03f096dd1a84d7897d",
  measurementId: "G-648870XQGH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
