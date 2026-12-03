import api from '@/shared/lib/axios'
import type { Profile, User } from '../store/authStore'

type AuthResponse = { user: User; token: string }

type ApiProfile = {
  fullName: string
  displayName: string | null
  homeCountry: string
  hostUniversity: string | null
  programType: string | null
  arrivalYear: number | null
  languages: string[] | null
  bio: string | null
  interests: string[] | null
  isAvailableAsMentor: boolean
}

export function toStoreProfile(data: ApiProfile): Profile {
  return {
    fullName: data.fullName,
    displayName: data.displayName ?? '',
    homeCountry: data.homeCountry,
    hostUniversity: data.hostUniversity ?? '',
    programType: data.programType ?? '',
    arrivalYear: data.arrivalYear ?? 0,
    languages: data.languages ?? [],
    bio: data.bio ?? '',
    interests: data.interests ?? [],
    isAvailableAsMentor: data.isAvailableAsMentor,
  }
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/api/auth/login', { email, password })
  return response.data
}

export async function signup(email: string, password: string, role: string): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/api/auth/signup', { email, password, role })
  return response.data
}

export async function getMe(): Promise<User> {
  const response = await api.get<User>('/api/auth/me')
  return response.data
}

export async function getProfile(): Promise<Profile> {
  const response = await api.get<ApiProfile>('/api/users/profile')
  return toStoreProfile(response.data)
}

export type ProfileUpdate = Partial<{
  fullName: string
  displayName: string
  homeCountry: string
  hostUniversity: string
  programType: string
  arrivalYear: number
  languages: string[]
  bio: string
  interests: string[]
  isAvailableAsMentor: boolean
}>

export async function updateProfile(data: ProfileUpdate): Promise<Profile> {
  const response = await api.patch<ApiProfile>('/api/users/profile', data)
  return toStoreProfile(response.data)
}

export async function deleteProfile(): Promise<void> {
  await api.delete('/api/users/profile')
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

  const response = await api.post<ApiProfile>('/api/users/profile', payload)
  return toStoreProfile(response.data)
}
