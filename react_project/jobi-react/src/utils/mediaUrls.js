/**
 * Media URL helpers - backend returns:
 * - Images: Cloudinary URLs (https://res.cloudinary.com/...)
 * - Videos: Azure URLs
 * - CVs: Azure URLs
 * When URL starts with http, use as-is. Otherwise fallback to local API assets.
 */

import { API_BASE } from '../api/config';

export const getCloudinaryImageUrl = (url, localPath, fallback = '') => {
  if (!url) return fallback;
  if (String(url).startsWith('http')) return url;
  return localPath ? `${API_BASE}${localPath}${url}` : fallback;
};

export const getAzureMediaUrl = (url, localPath, fallback = null) => {
  if (!url) return fallback;
  if (String(url).startsWith('http')) return url;
  return localPath ? `${API_BASE}${localPath}${url}` : fallback;
};

/** Candidate/Employer profile images - Cloudinary URLs or local path */
export const getProfileImageUrl = (url, fallback = '/images/candidates/img_01.jpg') => {
  if (!url) return fallback;
  if (String(url).startsWith('http')) return url;
  return `${API_BASE}/assets/images/profile/${url}`;
};
