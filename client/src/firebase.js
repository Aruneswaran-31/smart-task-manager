import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6HCH2T5TrmxyPiNHHZbDF8B0_Ej4wtsQ",
  authDomain: "smart-task-manager-2be04.firebaseapp.com",
  projectId: "smart-task-manager-2be04",
  storageBucket: "smart-task-manager-2be04.firebasestorage.app",
  messagingSenderId: "679403217118",
  appId: "1:679403217118:web:6ef15b1ff5000ff1f8624f",
  measurementId: "G-LKRSRVXEN7"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);