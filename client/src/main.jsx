import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Homepage from "./pages/Homepage";
import Tickets from "./pages/Tickets";
import TicketDetail from "./pages/TicketDetail";
import KBList from "./pages/KBList";
import KBEditor from "./pages/KBEditor";
import Config from "./pages/Config";
import useAuth from "./store/useAuth";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";

function RequireAuth({ children }) {
  const token = useAuth((state) => state.token) || localStorage.getItem("token");
  if (!token) return <Navigate to="/home" replace />;
  return <>{children}</>;
}

// ✅ Wrapper to conditionally render Navbar
function AppLayout() {
  const location = useLocation();

  // Hide navbar on all admin pages
  const hideNavbar = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Protected routes */}
          <Route
            path="/tickets"
            element={
              <RequireAuth>
                <Tickets />
              </RequireAuth>
            }
          />
          <Route
            path="/tickets/:id"
            element={
              <RequireAuth>
                <TicketDetail />
              </RequireAuth>
            }
          />

          <Route
            path="/kb"
            element={
              <RequireAuth>
                <KBList />
              </RequireAuth>
            }
          />
          <Route
            path="/kb/new"
            element={
              <RequireAuth>
                <KBEditor />
              </RequireAuth>
            }
          />
          <Route
            path="/kb/:id"
            element={
              <RequireAuth>
                <KBEditor />
              </RequireAuth>
            }
          />
          <Route
            path="/config"
            element={
              <RequireAuth>
                <Config />
              </RequireAuth>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  </React.StrictMode>
);
