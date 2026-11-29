import axios from 'axios'

export const BASE_URL = import.meta.env.DEV ? 'http://127.0.0.1:8000' : '/XX_SERVER_MODULE/BACKEND'
export const STORAGE_URL = `${BASE_URL}/storage`

const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('facegram_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401 && localStorage.getItem('facegram_token')) {
      localStorage.removeItem('facegram_token')
      localStorage.removeItem('facegram_user')
      window.location.href = import.meta.env.BASE_URL
    }

    return Promise.reject(error)
  }
)

export default api