// Lokalda birbaşa API-yə, canlıda isə Vercel proxy-si (/api → jobi.runasp.net) üzərindən gedir.
// VITE_API_URL təyin olunsa, onu istifadə edir.
const fallback = import.meta.env.PROD ? '/api' : 'http://localhost:5183';
export const API_BASE = (import.meta.env.VITE_API_URL || fallback).replace(/\/+$/, '');
