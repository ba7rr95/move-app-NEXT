import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.themoviedb.org/3',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('movieverseToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
