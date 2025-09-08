import React, { useEffect, useState } from "react";
import useAdminAuth from "../store/useAdminAuth";
import api from "../api/client";
import axios from "axios";

export default function AdminDashboard() {
  const { admin, logout } = useAdminAuth();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await axios.get("api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {admin?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Users */}
          <div className="bg-white shadow rounded-lg p-5">
            <h2 className="text-lg font-medium text-gray-700">Total Users</h2>
            <p className="mt-2 text-2xl font-bold">{stats?.users || 0}</p>
          </div>

          {/* Tickets */}
          <div className="bg-white shadow rounded-lg p-5">
            <h2 className="text-lg font-medium text-gray-700">Active Tickets</h2>
            <p className="mt-2 text-2xl font-bold">{stats?.tickets || 0}</p>
          </div>

          {/* Admins */}
          <div className="bg-white shadow rounded-lg p-5">
            <h2 className="text-lg font-medium text-gray-700">Admin Users</h2>
            <p className="mt-2 text-2xl font-bold">{stats?.admins || 0}</p>
          </div>
        </div>

        {/* Permissions */}
        <div className="mt-6 bg-white shadow rounded-lg p-5">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Your Permissions</h3>
          <div className="flex flex-wrap gap-2">
            {admin?.permissions?.map((permission: string) => (
              <span
                key={permission}
                className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
              >
                {permission.replace("_", " ").toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
