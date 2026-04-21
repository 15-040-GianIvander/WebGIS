import axios from 'axios';

const api = axios.create({
  // VITE_API_URL ini ngarah ke backend lu
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

// Interceptor buat nambahin token otomatis [cite: 426-433]
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor buat nendang user kalau token expired (401) [cite: 434-444]
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;