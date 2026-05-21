import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { connectSocket, disconnectSocket } from '../services/socket.js';

const AuthContext = createContext(null);

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = useCallback((payload) => {
    localStorage.setItem('token', payload.token);
    localStorage.setItem('user', JSON.stringify(payload.user));
    setToken(payload.token);
    setUser(payload.user);
    connectSocket();
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    disconnectSocket();
  }, []);

  const isAuthenticated = Boolean(token);
  const role = token ? parseJwt(token)?.role || user?.role : null;

  useEffect(() => {
    if (!token) return;

    const payload = parseJwt(token);
    const expiresAt = payload?.exp ? payload.exp * 1000 : null;
    if (expiresAt && expiresAt <= Date.now()) {
      logout();
      return;
    }

    connectSocket();
  }, [token, logout]);

  const value = useMemo(() => ({
    token,
    user,
    login,
    logout,
    isAuthenticated,
    role
  }), [token, user, login, logout, isAuthenticated, role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
