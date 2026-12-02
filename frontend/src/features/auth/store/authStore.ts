import { create } from 'zustand'

export interface User {
  id: string
  email: string
  role: 'student' | 'peer_mentor' | 'counselor' | 'admin'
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
  user: User | null
  token: string | null
  profile: Profile | null
  setAuth: (user: User, token: string) => void
  setProfile: (profile: Profile) => void
  clearAuth: () => void
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  profile: null,
  setAuth: (user, token) => {
    localStorage.setItem('token', token)
    set({ user, token })
  },
  setProfile: (profile) => {
    set({ profile })
  },
  clearAuth: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, profile: null })
  },
}))

export default useAuthStore
