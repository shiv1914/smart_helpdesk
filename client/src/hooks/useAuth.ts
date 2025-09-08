import { useState, useEffect } from "react";
import client from "../api/client";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await client.get("/auth/me");
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await client.post("/auth/login", { email, password });
   
  };

  const logout = async () => {
    await client.post("/auth/logout");
    setUser(null);
  };

  return { user, loading, login, logout };
}
