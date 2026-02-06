import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCNhUR-2fOokj6OCC2vj8f712fwxt9KSaA",
  authDomain: "dashboard-project-39f47.firebaseapp.com",
  projectId: "dashboard-project-39f47",
  storageBucket: "dashboard-project-39f47.firebasestorage.app",
  messagingSenderId: "266295172431",
  appId: "1:266295172431:web:63c0ea63618d4996fc393a",
  measurementId: "G-B8B606RQHM"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
