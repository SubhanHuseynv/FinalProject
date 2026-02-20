import { API_BASE } from './config';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USERNAME_KEY = 'username';
const EXPIRES_KEY = 'tokenExpires';

export function setAuthData({ token, refreshToken, username, expires }) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(USERNAME_KEY, username);
  localStorage.setItem(EXPIRES_KEY, expires);
  localStorage.setItem('isAuthenticated', 'true');
  window.dispatchEvent(new CustomEvent('auth-change'));
}

export function clearAuth() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
  localStorage.removeItem(EXPIRES_KEY);
  localStorage.removeItem('isAuthenticated');
  window.dispatchEvent(new CustomEvent('auth-change'));
}

export function getToken() {
  return typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
}

export function getRefreshToken() {
  return typeof window !== 'undefined' ? localStorage.getItem(REFRESH_TOKEN_KEY) : null;
}

export function isAuthenticated() {
  return typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') === 'true';
}

export async function refreshToken() {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');
  const res = await fetch(`${API_BASE}/Auth/Refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: refresh }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || 'Refresh failed');
  }
  const data = await res.json();
  setAuthData({
    token: data.token,
    refreshToken: data.refreshToken,
    username: data.username,
    expires: data.expires,
  });
  return data.token;
}

export async function login(usernameOrEmail, password) {
  const form = new FormData();
  form.append('UsernameOrEmail', usernameOrEmail);
  form.append('Password', password);
  const res = await fetch(`${API_BASE}/Auth/Login`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Login failed');
  }
  const data = await res.json();
  setAuthData({
    token: data.token,
    refreshToken: data.refreshToken,
    username: data.username,
    expires: data.expires,
  });
  return data;
}

export async function registerCandidate(data) {
  const form = new FormData();
  form.append('Name', data.name);
  form.append('Surname', data.surname);
  form.append('Username', data.username);
  form.append('Email', data.email);
  form.append('Password', data.password);
  form.append('ConfirmPassword', data.confirmPassword);
  form.append('Headline', data.headline);
  if (data.bio) form.append('Bio', data.bio);
  if (data.profile && data.profile instanceof File) form.append('Profile', data.profile);
  const res = await fetch(`${API_BASE}/Auth/Candidate`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Registration failed');
  }
}

export async function registerEmployer(data) {
  const form = new FormData();
  form.append('Name', data.name);
  form.append('Username', data.username);
  form.append('Email', data.email);
  form.append('Password', data.password);
  form.append('ConfirmPassword', data.confirmPassword);
  form.append('Bio', data.bio);
  form.append('CityId', String(data.cityId));
  if (data.profile && data.profile instanceof File) form.append('Profile', data.profile);
  const res = await fetch(`${API_BASE}/Auth/Employer`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Registration failed');
  }
}
