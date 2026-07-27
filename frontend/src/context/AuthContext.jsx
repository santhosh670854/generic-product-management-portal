import React, { createContext, useContext, useEffect, useState } from 'react';
import { getToken, setToken, logout as doLogout } from '../services/auth';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      (async () => {
        try {
          const res = await api.get('/v1/auth/profile');
          setUser(res.data?.data || res.data);
        } catch (e) {
          console.warn('Failed to fetch profile', e.message);
        }
      })();
    }
  }, [token]);

  const login = (tok) => {
    setToken(tok);
    setTokenState(tok);
  };

  const logout = () => {
    doLogout();
    setTokenState(null);
    setUser(null);
  };

  return <AuthContext.Provider value={{ token, user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
