import { logoutAdmin } from "../firebase/Auth.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLogout = async () => {
    await logoutAdmin();
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center bg-white shadow p-4">
      <h2 className="font-semibold text-lg">Admin Dashboard</h2>

      <div className="flex gap-4 items-center">
        <p className="text-sm">{user?.email}</p>

        <button
          onClick={handleLogout}
          className="bg-black text-white px-3 py-1 rounded cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
