import { db } from "./Firebase.config.js";
import { collection, onSnapshot } from "firebase/firestore";

export const listenDashboardStats = (callback) => {
  const usersRef = collection(db, "users");

  return onSnapshot(usersRef, (snapshot) => {
    const users = snapshot.docs.map((doc) => doc.data());

    const totalUsers = users.length;
    const activeUsers = users.filter((u) => u.status === "active").length;
    const adminUsers = users.filter((u) => u.role === "admin").length;

    callback({
      totalUsers,
      activeUsers,
      adminUsers,
    });
  });
};
