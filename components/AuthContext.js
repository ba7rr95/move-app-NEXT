import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../lib/clientApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('movieverseUser');
    if (savedUser) setUser(JSON.parse(savedUser));
    setReady(true);
  }, []);

  const saveSession = useCallback(({ token, user: nextUser }) => {
    localStorage.setItem('movieverseToken', token);
    localStorage.setItem('movieverseUser', JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const login = useCallback(async (payload) => {
    const data = await apiRequest('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) });
    saveSession(data);
  }, [saveSession]);

  const register = useCallback(async (payload) => {
    const data = await apiRequest('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) });
    saveSession(data);
  }, [saveSession]);

  const logout = useCallback(() => {
    localStorage.removeItem('movieverseToken');
    localStorage.removeItem('movieverseUser');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, ready, isAuthenticated: Boolean(user), login, register, logout }),
    [login, logout, ready, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
