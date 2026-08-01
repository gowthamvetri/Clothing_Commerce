import axios from 'axios';
import useAuthStore from '../store/authStore';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach JWT token safely from localStorage or Zustand store
api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem('auth_token');
    if (!token) {
      token = useAuthStore.getState().token;
      if (token) {
        localStorage.setItem('auth_token', token);
      }
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and logout Zustand state safely
      useAuthStore.getState().logout();
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/admin/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
export { API_BASE_URL };
