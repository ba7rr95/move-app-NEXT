import { createContext, useContext, useMemo, useState } from 'react';
import { authService } from '../services/authService.js';
import { useLanguage } from './LanguageContext.jsx';
import { useToast } from './ToastContext.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const { showToast } = useToast();
  const { t } = useLanguage();

  const login = async (credentials) => {
    const session = await authService.login(credentials);
    setUser(session.user);
    showToast(t('welcomeBack', { name: session.user.name }), 'success');
    return session.user;
  };

  const register = async (payload) => {
    const session = await authService.register(payload);
    setUser(session.user);
    showToast(t('accountCreated', { name: session.user.name }), 'success');
    return session.user;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    showToast(t('loggedOut'), 'info');
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
