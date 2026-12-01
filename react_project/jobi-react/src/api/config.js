// API ünvanı build zamanı VITE_API_URL env dəyişənindən gəlir (Vercel/Netlify-da təyin edin).
export const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5183').replace(/\/+$/, '');
