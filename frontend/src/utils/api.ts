import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

// 请求拦截器 - 添加token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string) => 
    api.post('/auth/register', { email, password, name }),
  me: () => api.get('/auth/me'),
}

// Snippet API
export const snippetApi = {
  list: (params?: { page?: number; limit?: number; tag?: string; search?: string }) => 
    api.get('/snippets', { params }),
  get: (id: string) => api.get(`/snippets/${id}`),
  create: (data: { title: string; description: string; code: string; language: string; tags?: string[] }) => 
    api.post('/snippets', data),
  update: (id: string, data: Partial<{ title: string; description: string; code: string; language: string; tags: string[]; isPublic: boolean }>) => 
    api.put(`/snippets/${id}`, data),
  delete: (id: string) => api.delete(`/snippets/${id}`),
  toggleFavorite: (id: string) => api.patch(`/snippets/${id}/favorite`),
  search: (query: string) => api.get('/snippets/search', { params: { q: query } }),
}

// AI API
export const aiApi = {
  generateComment: (code: string, language: string) => 
    api.post('/ai/comment', { code, language }),
  explainCode: (code: string) => api.post('/ai/explain', { code }),
  optimizeCode: (code: string) => api.post('/ai/optimize', { code }),
  suggestTags: (code: string) => api.post('/ai/tags', { code }),
}

// Project API
export const projectApi = {
  list: () => api.get('/projects'),
  get: (id: string) => api.get(`/projects/${id}`),
  create: (data: { name: string; description: string; repoUrl?: string }) => 
    api.post('/projects', data),
  update: (id: string, data: Partial<{ name: string; description: string }>) => 
    api.put(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
  sync: (id: string) => api.post(`/projects/${id}/sync`),
}

export default api
