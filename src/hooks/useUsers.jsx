import { useEffect, useState } from "react";

import {
  listenUsers,
  addUser as addUserService,
  deleteUser as deleteUserService,
  updateUser as updateUserService,
} from "../firebase/User.service.js";

export default function useUsers() {
  const [users, setUsers] = useState([]);

  // ✅ Realtime listener
  useEffect(() => {
    const unsubscribe = listenUsers((data) => {
      setUsers(data);
    });

    return () => unsubscribe();
  }, []);

  // ✅ ADD USER
  const addUser = async (data) => {
    await addUserService({
      ...data,
      createdAt: Date.now(),
    });
  };

  // ✅ DELETE USER
  const deleteUser = async (id) => {
    await deleteUserService(id);
  };

  // ✅ UPDATE USER
  const updateUser = async (id, data) => {
    await updateUserService(id, data);
  };

  return {
    users,
    addUser,
    deleteUser,
    updateUser,
  };
}
