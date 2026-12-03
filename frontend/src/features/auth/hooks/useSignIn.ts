import { useMutation } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { setToken } from '@/shared/lib/token'
import useAuthStore, { type User } from '../store/authStore'
import { getProfile, login, signup } from '../api/auth.api'

type Session = { user: User; token: string }

function useStartSession() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setAuth, setProfile } = useAuthStore()

  return async ({ user, token }: Session) => {
    setToken(token)
    const profile = await getProfile().catch(() => null)
    setProfile(profile)
    setAuth(user, token)
    const from = (location.state as { from?: string } | null)?.from
    navigate(profile ? from ?? '/dashboard' : '/profile-setup', { replace: true })
  }
}

export function useLogin() {
  const startSession = useStartSession()
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => login(email, password),
    onSuccess: startSession,
  })
}

export function useSignup() {
  const startSession = useStartSession()
  return useMutation({
    mutationFn: ({ email, password, role }: { email: string; password: string; role: string }) =>
      signup(email, password, role),
    onSuccess: startSession,
  })
}
