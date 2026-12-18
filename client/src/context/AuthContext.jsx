import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem('arenahub_token')) api('/auth/me').then((d) => setUser(d.user)).catch(() => localStorage.removeItem('arenahub_token')).finally(() => setLoading(false)); else setLoading(false); }, []);
  async function authenticate(path, values) { const data = await api(path, { method: 'POST', body: JSON.stringify(values) }); localStorage.setItem('arenahub_token', data.token); setUser(data.user); }
  function logout() { localStorage.removeItem('arenahub_token'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login: (v) => authenticate('/auth/login', v), register: (v) => authenticate('/auth/register', v), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
