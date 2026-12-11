import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function getDashboardPathByRole(role) {
  switch (role) {
    case 'seller':
      return '/seller/dashboard';
    case 'admin':
    case 'manager':
      return '/admin/dashboard';
    case 'buyer':
    default:
      return '/buyer/dashboard';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('gv_theme') === 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('gv_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('gv_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const token = localStorage.getItem('gv_token') || sessionStorage.getItem('gv_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get('/auth/me')
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        localStorage.removeItem('gv_token');
        sessionStorage.removeItem('gv_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persistToken = (token, rememberMe = true) => {
    if (rememberMe) {
      localStorage.setItem('gv_token', token);
      sessionStorage.removeItem('gv_token');
    } else {
      sessionStorage.setItem('gv_token', token);
      localStorage.removeItem('gv_token');
    }
  };

  const login = async ({ email, password, rememberMe = true }) => {
    const res = await api.post('/auth/login', { email, password });
    persistToken(res.data.token, rememberMe);
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async ({ name, email, password, companyName, role }) => {
    const res = await api.post('/auth/register', { name, email, password, companyName, role });
    persistToken(res.data.token, true);
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem('gv_token');
    sessionStorage.removeItem('gv_token');
    setUser(null);
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        darkMode,
        toggleDarkMode,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
