import { create } from 'zustand'
import { clearToken, getToken, setToken } from '@/shared/lib/token'

export type Role = 'student' | 'peer_mentor' | 'counselor' | 'admin'

export type AuthStatus = 'checking' | 'authenticated' | 'anonymous'

export interface User {
  id: string
  email: string
  role: Role
}

export interface Profile {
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
}

interface AuthState {
  status: AuthStatus
  user: User | null
  token: string | null
  profile: Profile | null
  setAuth: (user: User, token: string) => void
  setProfile: (profile: Profile | null) => void
  clearAuth: () => void
}

const initialToken = getToken()

const useAuthStore = create<AuthState>((set) => ({
  status: initialToken ? 'checking' : 'anonymous',
  user: null,
  token: initialToken,
  profile: null,
  setAuth: (user, token) => {
    setToken(token)
    set({ user, token, status: 'authenticated' })
  },
  setProfile: (profile) => {
    set({ profile })
  },
  clearAuth: () => {
    clearToken()
    set({ user: null, token: null, profile: null, status: 'anonymous' })
  },
}))

export default useAuthStore
