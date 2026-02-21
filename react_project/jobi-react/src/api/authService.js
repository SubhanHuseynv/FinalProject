import { API_BASE } from './config';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USERNAME_KEY = 'username';
const EXPIRES_KEY = 'tokenExpires';

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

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

export function getUsername() {
  return typeof window !== 'undefined' ? localStorage.getItem(USERNAME_KEY) : null;
}

export function getUserRole() {
  const token = getToken();
  if (!token) return null;
  
  const payload = parseJwt(token);
  if (!payload) return null;
  
  const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] 
            || payload['role']
            || payload['roles'];
  
  if (Array.isArray(role)) {
    return role[0];
  }
  return role || null;
}

export async function logout() {
  const refresh = getRefreshToken();
  if (refresh) {
    try {
      await fetch(`${API_BASE}/Auth/Logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: refresh }),
      });
    } catch {
      // Ignore logout API errors
    }
  }
  clearAuth();
}

export async function refreshToken() {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');
  const res = await fetch(`${API_BASE}/Auth/Refresh?refreshToken=${encodeURIComponent(refresh)}`, {
    method: 'POST',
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

export async function confirmEmail(userId, token) {
  const res = await fetch(`${API_BASE}/Auth/confirm-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, token }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Email confirmation failed');
  }
}

export async function resendConfirmationEmail(email) {
  const res = await fetch(`${API_BASE}/Auth/resend-confirm-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Failed to resend confirmation email');
  }
}
