import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAbp1lqsaYHVfxv5hW_3enuZrCiJLps6Fc",
  authDomain: "elec-store-a9f8b.firebaseapp.com",
  projectId: "elec-store-a9f8b",
  storageBucket: "elec-store-a9f8b.firebasestorage.app",
  messagingSenderId: "1045552649664",
  appId: "1:1045552649664:web:e0331572770833b385a425",
  measurementId: "G-Y7HYVCWT7C"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);