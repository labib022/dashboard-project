import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./Firebase.config.js";

const usersRef = collection(db, "users");


// ✅ LISTEN USERS (Realtime)
export const listenUsers = (callback) => {
  return onSnapshot(usersRef, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(data);
  });
};


// ✅ ADD USER
export const addUser = (data) => {
  return addDoc(usersRef, data);
};


// ✅ DELETE USER
export const deleteUser = (id) => {
  return deleteDoc(doc(db, "users", id));
};


// ✅ UPDATE USER
export const updateUser = (id, data) => {
  return updateDoc(doc(db, "users", id), data);
};


// ⭐ UPDATE ROLE
export const updateUserRole = (id, role) => {
  return updateDoc(doc(db, "users", id), {
    role,
  });
};


// ⭐ UPDATE STATUS
export const updateUserStatus = (id, status) => {
  return updateDoc(doc(db, "users", id), {
    status,
  });
};
