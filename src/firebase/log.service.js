import { db } from "./Firebase.config.js";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const logRef = collection(db, "logs");

// ADD LOG
export const addLog = async (email, action) => {
  await addDoc(logRef, {
    email,
    action,
    createdAt: serverTimestamp(),
  });
};

// LISTEN LOGS
export const listenLogs = (callback) => {
  const q = query(logRef, orderBy("createdAt", "desc"));

  return onSnapshot(q, (snapshot) => {
    const logs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(logs);
  });
};
