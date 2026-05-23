import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('agropulse-user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.profile()
      .then(({ user: currentUser }) => {
        setUser(currentUser);
        localStorage.setItem('agropulse-user', JSON.stringify(currentUser));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const persistSession = ({ token, user: currentUser }) => {
    localStorage.setItem('agropulse-token', token);
    localStorage.setItem('agropulse-user', JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const login = async (payload, admin = false) => {
    const data = admin ? await authService.adminLogin(payload) : await authService.login(payload);
    persistSession(data);
    toast.success('Welcome to AgroPulse');
    return data.user;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    persistSession(data);
    toast.success('Account created');
    return data.user;
  };

  const logout = async () => {
    await authService.logout().catch(() => {});
    localStorage.removeItem('agropulse-token');
    localStorage.removeItem('agropulse-user');
    setUser(null);
    toast.success('Logged out');
  };

  const updateProfile = async (payload) => {
    const data = await authService.updateProfile(payload);
    localStorage.setItem('agropulse-user', JSON.stringify(data.user));
    setUser(data.user);
    toast.success('Profile updated');
    return data.user;
  };

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
    updateProfile,
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
