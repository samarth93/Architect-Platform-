import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/api/auth/login', credentials),
  register: (data: { username: string; email: string; password: string; fullName: string }) =>
    api.post('/api/auth/register', data),
};

// Project APIs
export const projectAPI = {
  getAll: () => api.get('/api/projects'),
  getById: (id: string) => api.get(`/api/projects/${id}`),
  getByCategory: (category: string) => api.get(`/api/projects/category/${category}`),
  search: (query: string) => api.get(`/api/projects/search?query=${query}`),
  create: (project: any) => api.post('/api/projects', project),
  update: (id: string, project: any) => api.put(`/api/projects/${id}`, project),
  delete: (id: string) => api.delete(`/api/projects/${id}`),
};

// Photo APIs
export const photoAPI = {
  getAll: () => api.get('/api/photos'),
  getById: (id: string) => api.get(`/api/photos/${id}`),
  getByProjectId: (projectId: string) => api.get(`/api/photos/project/${projectId}`),
  upload: (photo: any) => api.post('/api/photos/upload', photo),
  delete: (id: string) => api.delete(`/api/photos/${id}`),
};

export default api;
