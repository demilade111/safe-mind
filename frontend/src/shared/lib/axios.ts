import axios, { AxiosError } from 'axios'
import { getToken } from '@/shared/lib/token'
import { API_URL } from '@/shared/lib/config'

const api = axios.create({
  baseURL: API_URL,
  timeout: 15_000,
})

let unauthorizedHandler: (() => void) | null = null

export function onUnauthorized(handler: () => void): () => void {
  unauthorizedHandler = handler
  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null
  }
}

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const sentToken = Boolean(error.config?.headers?.Authorization)
    if (error.response?.status === 401 && sentToken) unauthorizedHandler?.()
    return Promise.reject(error)
  },
)

type ErrorBody = { error?: string; message?: string; details?: Record<string, string[] | undefined> }

export function apiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'We could not reach Safe Mind. Check your connection and try again.'
    const data = error.response.data as ErrorBody | undefined
    const details = data?.details ? Object.values(data.details).flat().filter(Boolean) : []
    if (details.length) return details.join(' ')
    if (error.response.status === 429) return 'Too many attempts. Please wait a moment and try again.'
    return data?.error ?? data?.message ?? fallback
  }
  return fallback
}

export default api
