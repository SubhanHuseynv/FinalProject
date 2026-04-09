import { API_BASE } from './config';
import { getToken, refreshToken, clearAuth } from './authService';
import { extractApiErrorMessage } from './errorUtils';

export async function authFetch(url, options = {}, config = {}) {
  let token = getToken();
  const doRequest = (t) => {
    const headers = { ...options.headers };
    if (t) headers['Authorization'] = `Bearer ${t}`;
    return fetch(url.startsWith('http') ? url : `${API_BASE}${url}`, { ...options, headers, credentials: 'include' });
  };

  let res = await doRequest(token);
  if (res.status === 401 && token) {
    try {
      token = await refreshToken();
      res = await doRequest(token);
    } catch (err) {
      clearAuth();
      window.location.href = '/';
      throw (err instanceof Error ? err : new Error('Session expired'));
    }
  }
  return res;
}

export async function updateUserProfile(userId, data) {
  const form = new FormData();
  if (data.username != null) form.append('Username', data.username);
  if (data.password != null) form.append('Password', data.password);
  if (data.oldPassword != null) form.append('OldPassword', data.oldPassword);
  const res = await authFetch(`/User/${userId}`, {
    method: 'PUT',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(extractApiErrorMessage(err, 'Update failed', res.status));
  }
}

export async function deleteUser(data) {
  const res = await authFetch('/User', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usernameOrEmail: data.usernameOrEmail, password: data.password }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(extractApiErrorMessage(err, 'Delete failed', res.status));
  }
}
