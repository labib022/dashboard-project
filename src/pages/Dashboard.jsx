import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import { listenDashboardStats } from "../firebase/dashboard.service.js";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    adminUsers: 0,
  });

  useEffect(() => {
    const unsubscribe = listenDashboardStats(setStats);
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Dashboard Content */}
      <div className="p-6 w-full">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          <Card title="Total Users" value={stats.totalUsers} />
          <Card title="Active Users" value={stats.activeUsers} />
          <Card title="Admins" value={stats.adminUsers} />
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow p-6 rounded">
      <h2 className="text-gray-500">{title}</h2>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
