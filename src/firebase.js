// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with YOUR Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDqK0uTsSCTGz4a0RMI-5lomw_oJDZiDz8",
  authDomain: "eventoptiflow.firebaseapp.com",
  projectId: "eventoptiflow",
  storageBucket: "eventoptiflow.firebasestorage.app",
  messagingSenderId: "549661408612",
  appId: "1:549661408612:web:cfc0c22f37ec884e71ce71",
  measurementId: "G-4ZEC85W0PH"
};


export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
