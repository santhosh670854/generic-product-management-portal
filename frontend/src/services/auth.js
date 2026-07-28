import api from './api';

const TOKEN_KEY = 'handmade_craft_token';

export async function login(emailOrPayload, password, admin = false) {
  const endpoint = '/auth/login';
  const payload = typeof emailOrPayload === 'string'
    ? { email: emailOrPayload, password }
    : emailOrPayload;

  if (admin) {
    payload.admin = true;
  }

  const res = await api.post(endpoint, payload);
  const token = res.data?.data?.token || res.data?.token;
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
  return res.data;
}

export async function register(payload) {
  const res = await api.post('/auth/register', payload);
  return res.data;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  delete api.defaults.headers.common.Authorization;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
}
