import { createContext, useContext, useMemo, useState } from 'react';
import { demoUsers } from '../data/mockData.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ecoverse_user');
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return parsed.email ? parsed : null;
  });
  const [theme, setTheme] = useState(() => localStorage.getItem('ecoverse_theme') || 'light');

  const login = ({ email, password, role }) => {
    const nextUser = demoUsers.find((item) => item.email === email && item.password === password && item.role === role);
    if (!nextUser) {
      return { ok: false, message: 'Invalid demo credentials for the selected role.' };
    }
    const safeUser = { ...nextUser };
    delete safeUser.password;
    localStorage.setItem('ecoverse_user', JSON.stringify(safeUser));
    localStorage.setItem('ecoverse_access_token', 'demo-access-token');
    setUser(safeUser);
    return { ok: true };
  };

  const loginAs = (role) => {
    const nextUser = demoUsers.find((item) => item.role === role) || demoUsers[0];
    return login({ email: nextUser.email, password: nextUser.password, role });
  };

  const logout = () => {
    localStorage.removeItem('ecoverse_user');
    localStorage.removeItem('ecoverse_access_token');
    setUser(null);
  };

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ecoverse_theme', next);
      return next;
    });
  };

  const value = useMemo(() => ({ user, login, loginAs, logout, theme, toggleTheme }), [user, theme]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
