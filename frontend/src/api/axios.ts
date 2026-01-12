import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // La URL de tu NestJS
});

// Este interceptor pegará el token automáticamente en cada petición
api.interceptors.request.use((config) => {
  const authStorage = localStorage.getItem('auth-storage'); // Donde guardaremos el token
  if (authStorage) {
    const token = JSON.parse(authStorage).state.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;