import { create } from "zustand";

type Role = "admin" | "agent" | "user" | null;

interface AuthState {
  token: string | null;
  role: Role;
  setAuth: (token: string, role: Role) => void;
  logout: () => void;
}

const useAuth = create<AuthState>((set) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  role: (typeof window !== "undefined" ? (localStorage.getItem("role") as Role) : null) || null,

  setAuth: (token, role) => {
    localStorage.setItem("token", token);
    if (role) localStorage.setItem("role", role);
    set({ token, role });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    set({ token: null, role: null });
  },
}));

export default useAuth;
