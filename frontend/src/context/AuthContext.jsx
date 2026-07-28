import React, { createContext, useContext, useEffect, useState } from 'react';
import { getToken, setToken, logout as doLogout } from '../services/auth';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    (async () => {
      try {
        const res = await api.get('/auth/profile');
        setUser(res.data?.data || res.data);
      } catch (e) {
        console.warn('Failed to fetch profile', e.message);
        doLogout();
        setTokenState(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const login = (tok, profileData = null) => {
    setToken(tok);
    setTokenState(tok);
    if (profileData) {
      setUser(profileData);
    }
  };

  const logout = () => {
    doLogout();
    setTokenState(null);
    setUser(null);
  };

  return <AuthContext.Provider value={{ token, user, loading, login, logout, isAuthenticated: Boolean(token) }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
