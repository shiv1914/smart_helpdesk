import { create } from 'zustand';

interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

interface AdminAuthState {
  admin: Admin | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, admin: Admin) => void;
  logout: () => void;
  updateAdmin: (admin: Admin) => void;
}

const useAdminAuth = create<AdminAuthState>((set) => ({
  admin: null,
  token: localStorage.getItem('adminToken'),
  isAuthenticated: !!localStorage.getItem('adminToken'),
  
  setAuth: (token, admin) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminData', JSON.stringify(admin));
    set({ token, admin, isAuthenticated: true });
  },
  
  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    set({ token: null, admin: null, isAuthenticated: false });
  },
  
  updateAdmin: (admin) => {
    localStorage.setItem('adminData', JSON.stringify(admin));
    set({ admin });
  }
}));

export default useAdminAuth;
