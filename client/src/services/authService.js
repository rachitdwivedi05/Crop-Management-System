import api from './api';

export const authService = {
  register: (payload) => api.post('/auth/register', payload).then((res) => res.data.data),
  login: (payload) => api.post('/auth/login', payload).then((res) => res.data.data),
  adminLogin: (payload) => api.post('/auth/admin-login', payload).then((res) => res.data.data),
  logout: () => api.post('/auth/logout').then((res) => res.data),
  profile: () => api.get('/auth/profile').then((res) => res.data.data),
  updateProfile: (payload) => api.put('/auth/profile', payload).then((res) => res.data.data),
};
