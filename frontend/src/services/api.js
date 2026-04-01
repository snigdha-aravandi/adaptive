import axios from 'axios';

// VANGUARD BRIDGE: Uses the Vite proxy to avoid CORS/BLOCKED errors
const api = axios.create({
  baseURL: '/api', // Relative path to go through Vite Proxy (Port 5173)
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Session Expiry Logic
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
