import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import UserForm from "../components/UserForm.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

import useUsers from "../hooks/useUsers.jsx";

import {
  updateUserRole,
  updateUserStatus,
} from "../firebase/User.service.js";

import { addLog } from "../firebase/log.service";
import { useAuth } from "../hooks/UseAuth.jsx";

export default function Users() {
  const { users, addUser, deleteUser, updateUser } = useUsers();
  const { user } = useAuth();

  const [editingUser, setEditingUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // ✅ ADD / UPDATE USER
  const handleSubmit = async (data) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data);

        await addLog(user?.email || "Unknown", "Updated User");

        alert("User updated successfully ✅");
        setEditingUser(null);
      } else {
        await addUser(data);

        await addLog(user?.email || "Unknown", "Added User");

        alert("User added successfully ✅");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ DELETE USER
  const handleDelete = async () => {
  try {
    await deleteUser(deleteId);

    await addLog(user?.email || "Unknown", "Deleted User");

    alert("User deleted successfully ✅");
  } catch (error) {
    console.error(error);
  } finally {
    setDeleteId(null);
  }
};


  // ✅ STATUS TOGGLE
  const toggleStatus = async (u) => {
    try {
      const newStatus = u.status === "active" ? "inactive" : "active";

      await updateUserStatus(u.id, newStatus);

      await addLog(user?.email || "Unknown", "Changed User Status");
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ CHANGE ROLE
  const changeRole = async (id, role) => {
    try {
      await updateUserRole(id, role);

      await addLog(user?.email || "Unknown", "Changed User Role");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 w-full">
        <h1 className="text-3xl font-bold mb-6">Users</h1>

        <UserForm
          onSubmit={handleSubmit}
          editingUser={editingUser}
        />

        <table className="w-full bg-white shadow rounded">
          <thead>
            <tr className="border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b text-center">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>

                {/* ROLE */}
                <td>
                  <select
                    value={u.role}
                    onChange={(e) =>
                      changeRole(u.id, e.target.value)
                    }
                    className="border p-1"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>

                {/* STATUS */}
                <td>
                  <button
                    onClick={() => toggleStatus(u)}
                    className={`px-2 py-1 rounded text-white ${
                      u.status === "active"
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  >
                    {u.status}
                  </button>
                </td>

                {/* ACTION */}
                <td className="flex justify-center gap-3">
                  <button
                    onClick={() => setEditingUser(u)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(u.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ✅ DELETE MODAL */}
        {deleteId !== null && (
          <ConfirmModal
            message="Are you sure you want to delete this user?"
            onConfirm={handleDelete}
            onCancel={() => setDeleteId(null)}
          />
        )}
      </div>
    </div>
  );
}
  