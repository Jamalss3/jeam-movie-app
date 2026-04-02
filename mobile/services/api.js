import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const movieService = {
  getAll: (params) => api.get('/movies', { params }),
  getById: (id) => api.get(`/movies/${id}`),
  getFeatured: () => api.get('/movies/featured/list'),
  getTrending: () => api.get('/movies/trending/list'),
  search: (query) => api.get('/movies', { params: { search: query } }),
};

export const bookmarkService = {
  getAll: () => api.get('/bookmarks'),
  add: (movieId) => api.post(`/bookmarks/${movieId}`),
  remove: (movieId) => api.delete(`/bookmarks/${movieId}`),
  check: (movieId) => api.get(`/bookmarks/check/${movieId}`),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
};

export const userService = {
  getMe: () => api.get('/users/me'),
  updateMe: (data) => api.put('/users/me', data),
  changePassword: (data) => api.put('/users/me/password', data),
};

export default api;
