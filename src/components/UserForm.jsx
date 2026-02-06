import { useEffect, useState } from "react";

export default function UserForm({ onSubmit, editingUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "user",
    status: "active",
  });

  // 👉 Edit mode এ data load হবে
  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    }
  }, [editingUser]);

  // 👉 input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 👉 submit
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);

    // Add user হলে form reset
    if (!editingUser) {
      setForm({
        name: "",
        email: "",
        role: "user",
        status: "active",
      });
    }
  };

  // ⭐ VALIDATION
  const isValid =
    form.name.trim() !== "" &&
    form.email.trim() !== "";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 shadow rounded mb-6"
    >
      <input
        name="name"
        placeholder="Enter name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 mr-2"
      />

      <input
        name="email"
        placeholder="Enter email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 mr-2"
      />

      <button
        type="submit"
        disabled={!isValid}   // ⭐ button disable
        className={`px-4 py-2 text-white rounded ${
          isValid
            ? "bg-blue-500"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        {editingUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}
