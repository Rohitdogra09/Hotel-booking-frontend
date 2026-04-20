import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8089',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ✅ Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('hotel_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ✅ Auto logout if token expired (401 response)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('hotel_token')
      localStorage.removeItem('hotel_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default API