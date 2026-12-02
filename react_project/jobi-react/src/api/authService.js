import { API_BASE } from './config';
import { extractApiErrorMessage } from './errorUtils';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USERNAME_KEY = 'username';
const EXPIRES_KEY = 'tokenExpires';

function normalizeAuthMessage(rawMessage, status, context) {
  const msg = String(rawMessage || '').toLowerCase();

  if (status === 401) return 'Session expired. Please log in again.';
  if (status === 403) return 'You do not have permission for this action.';

  if (context === 'login') {
    if (msg.includes('username, email or password is invalid')) {
      return 'Username/email or password is incorrect.';
    }
    if (msg.includes('email not confirmed')) {
      return 'Please verify your email before signing in.';
    }
    if (msg.includes('account has been blocked') || msg.includes('locked')) {
      return 'Your account is blocked. Please contact support.';
    }
    return 'Login failed. Please try again.';
  }

  if (context === 'register') {
    if (msg.includes('duplicate') || msg.includes('already')) {
      return 'This username or email is already in use.';
    }
    if (msg.includes('password')) {
      return 'Password does not meet requirements. Please choose a stronger password.';
    }
    if (msg.includes('city not found')) {
      return 'Selected city is invalid. Please choose another city.';
    }
    if (msg.includes('file type is invalid')) {
      return 'Invalid file type. Please upload an image file.';
    }
    if (msg.includes('file size is invalid')) {
      return 'File is too large. Please upload an image up to 3MB.';
    }
    // Serverin konkret mesajını (məs. validasiya xətası) göstər, yoxdursa ümumi mətn.
    return rawMessage && !/^(Request|Registration) failed$/.test(rawMessage)
      ? `Registration failed: ${rawMessage}`
      : 'Registration failed. Please check your information and try again.';
  }

  return rawMessage || 'Request failed.';
}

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

export function setUsername(username) {
  if (typeof window === 'undefined') return;
  if (username != null) localStorage.setItem(USERNAME_KEY, username);
  window.dispatchEvent(new CustomEvent('auth-change'));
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

export function isUserAdmin() {
  const token = getToken();
  if (!token) return false;
  const payload = parseJwt(token);
  if (!payload) return false;
  const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
    || payload['role']
    || payload['roles'];
  const roles = Array.isArray(role) ? role : (role ? [role] : []);
  return roles.includes('Admin');
}

export function isAdminOnly() {
  const token = getToken();
  if (!token) return false;
  const payload = parseJwt(token);
  if (!payload) return false;
  const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
    || payload['role']
    || payload['roles'];
  const roles = Array.isArray(role) ? role : (role ? [role] : []);
  return roles.includes('Admin') && !roles.includes('Candidate') && !roles.includes('Employer');
}

/** Dashboard üçün əsas rol: Employer və ya Candidate üstünlük verir (Admin+Candidate/Employer üçün) */
export function getDashboardRole() {
  const token = getToken();
  if (!token) return null;
  const payload = parseJwt(token);
  if (!payload) return null;
  const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
    || payload['role']
    || payload['roles'];
  const roles = Array.isArray(role) ? role : (role ? [role] : []);
  if (roles.includes('Employer')) return 'Employer';
  if (roles.includes('Candidate')) return 'Candidate';
  return null;
}

function getClaimValue(payload, keys) {
  if (!payload || typeof payload !== 'object') return null;

  for (const key of keys) {
    if (payload[key] !== undefined && payload[key] !== null) {
      return payload[key];
    }
  }

  const entries = Object.entries(payload);
  for (const [claimKey, claimValue] of entries) {
    if (keys.some((k) => k.toLowerCase() === String(claimKey).toLowerCase())) {
      return claimValue;
    }
  }

  return null;
}

function toPositiveNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function getUserId() {
  const token = getToken();
  if (!token) return null;
  const payload = parseJwt(token);
  if (!payload) return null;
  const id = getClaimValue(payload, [
    'sub',
    'nameid',
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
  ]);
  return typeof id === 'string' && id.length > 0 ? id : null;
}

export function getProfileIdsFromToken() {
  const token = getToken();
  if (!token) return { candidateId: null, employerId: null };

  const payload = parseJwt(token);
  if (!payload) return { candidateId: null, employerId: null };

  const candidateIdRaw = getClaimValue(payload, ['CandidateId', 'candidateId']);
  const employerIdRaw = getClaimValue(payload, ['EmployerId', 'employerId']);

  return {
    candidateId: toPositiveNumber(candidateIdRaw),
    employerId: toPositiveNumber(employerIdRaw),
  };
}

export async function logout() {
  const refresh = getRefreshToken();
  if (refresh) {
    try {
      await fetch(`${API_BASE}/Auth/Logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ refreshToken: refresh }),
      });
    } catch {
    }
  }
  clearAuth();
}

export async function refreshToken() {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');
  const res = await fetch(`${API_BASE}/Auth/Refresh?refreshToken=${encodeURIComponent(refresh)}`, {
    method: 'POST',
    credentials: 'include',
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(extractApiErrorMessage(errText, 'Refresh failed', res.status));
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
    credentials: 'include',
  });
  if (!res.ok) {
    const err = await res.text();
    const parsed = extractApiErrorMessage(err, 'Login failed', res.status);
    throw new Error(normalizeAuthMessage(parsed, res.status, 'login'));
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
    const parsed = extractApiErrorMessage(err, 'Registration failed', res.status);
    throw new Error(normalizeAuthMessage(parsed, res.status, 'register'));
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
  form.append('EmployeeSize', String(data.employeeSize));
  if (data.profile && data.profile instanceof File) form.append('Profile', data.profile);
  const res = await fetch(`${API_BASE}/Auth/Employer`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    const parsed = extractApiErrorMessage(err, 'Registration failed', res.status);
    throw new Error(normalizeAuthMessage(parsed, res.status, 'register'));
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
    throw new Error(extractApiErrorMessage(err, 'Email confirmation failed', res.status));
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
    throw new Error(extractApiErrorMessage(err, 'Failed to resend confirmation email', res.status));
  }
}

export async function forgotPassword(email) {
  const res = await fetch(`${API_BASE}/Auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(extractApiErrorMessage(err, 'Failed to send reset password email', res.status));
  }
}

export async function resetPassword(email, token, newPassword) {
  const res = await fetch(`${API_BASE}/Auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, token, newPassword }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(extractApiErrorMessage(err, 'Failed to reset password', res.status));
  }
}
