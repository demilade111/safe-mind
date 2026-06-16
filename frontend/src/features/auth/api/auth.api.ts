import api from '../../../shared/lib/axios'

export async function login(email: string, password: string) {
  const response = await api.post('/api/auth/login', { email, password })
  return response.data
}

export async function signup(email: string, password: string, role: string) {
  const response = await api.post('/api/auth/signup', { email, password, role })
  return response.data
}

export async function getMe() {
  const response = await api.get('/api/auth/me')
  return response.data
}

export async function getProfile() {
  const response = await api.get('/api/users/profile')
  return {
    fullName: response.data.fullName,
    displayName: response.data.displayName,
    homeCountry: response.data.homeCountry,
    hostUniversity: response.data.hostUniversity,
    programType: response.data.programType,
    arrivalYear: response.data.arrivalYear,
    languages: response.data.languages,
  }
}

export async function createProfile(data: {
  fullName: string
  displayName?: string
  homeCountry: string
  hostUniversity?: string
  programType?: string
  arrivalYear?: number
  languages: string[]
  isAvailableAsMentor: boolean
  bio?: string
  interests?: string[]
  specialties?: string[]
}) {
  const payload: Record<string, unknown> = {
    fullName: data.fullName.trim(),
    homeCountry: data.homeCountry.trim(),
    languages: data.languages,
    isAvailableAsMentor: data.isAvailableAsMentor,
  }

  if (data.displayName?.trim()) payload.displayName = data.displayName.trim()
  if (data.hostUniversity?.trim()) payload.hostUniversity = data.hostUniversity.trim()
  if (data.programType) payload.programType = data.programType
  if (data.arrivalYear !== undefined && Number.isFinite(data.arrivalYear)) payload.arrivalYear = data.arrivalYear
  if (data.bio?.trim()) payload.bio = data.bio.trim()
  if (data.interests?.length) payload.interests = data.interests
  if (data.specialties?.length) payload.specialties = data.specialties

  const response = await api.post('/api/users/profile', payload)
  return response.data
}
