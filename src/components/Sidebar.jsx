import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-pink-500 text-white p-5">
      <h2 className="text-xl mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-3">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/logs">Logs</Link>

      </nav>
    </div>
  );
}
