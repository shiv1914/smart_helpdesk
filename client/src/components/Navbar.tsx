import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../store/useAuth";

export default function Navbar() {
  const { token, role, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/home");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/tickets" className="font-bold">Helpdesk</Link>
        {token && (
          <>
            
            <Link to="/tickets" className="opacity-90 hover:opacity-100">Tickets</Link>
            <Link to="/kb" className="opacity-90 hover:opacity-100">KB</Link>
            {role === "admin" && (
              <Link to="/config" className="opacity-90 hover:opacity-100">Settings</Link>
            )}
          </>
        )}
      </div>
      <div>
        {!token ? (
          <div className="flex gap-3">
           
          </div>
        ) : (
          <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
