import { API_BASE } from './config';
import { getToken, refreshToken, clearAuth } from './authService';

export async function authFetch(url, options = {}, config = {}) {
  const { logoutOnAuthFailure = false } = config;
  let token = getToken();
  const doRequest = (t) => {
    const headers = { ...options.headers };
    if (t) headers['Authorization'] = `Bearer ${t}`;
    return fetch(url.startsWith('http') ? url : `${API_BASE}${url}`, { ...options, headers });
  };

  let res = await doRequest(token);
  if (res.status === 401 && token) {
    try {
      token = await refreshToken();
      res = await doRequest(token);
    } catch (err) {
      if (logoutOnAuthFailure) {
        clearAuth();
        window.location.href = '/';
      }
      throw (err instanceof Error ? err : new Error('Session expired'));
    }
  }
  return res;
}
