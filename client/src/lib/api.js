import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ecoverse_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  const user = localStorage.getItem('ecoverse_user');
  if (user) {
    const parsed = JSON.parse(user);
    config.headers['x-demo-user-id'] = parsed.id;
    config.headers['x-demo-role'] = parsed.role;
    config.headers['x-demo-name'] = parsed.name;
    config.headers['x-demo-school'] = parsed.school;
  }
  return config;
});
