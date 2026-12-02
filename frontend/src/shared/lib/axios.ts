import axios from 'axios'
import { getToken } from '../hooks/useToken'
import { API_URL } from './config'

const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function apiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  const data = (error as { response?: { data?: { error?: string; details?: Record<string, string[]> } } })
    ?.response?.data
  if (data?.details) return Object.values(data.details).flat().join(' ')
  return data?.error ?? fallback
}

export default api
