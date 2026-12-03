import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { onUnauthorized } from '@/shared/lib/axios'
import useAuthStore from '../store/authStore'
import { getMe, getProfile } from '../api/auth.api'

export function useInitAuth() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  useEffect(() => {
    return onUnauthorized(() => {
      const { status, clearAuth } = useAuthStore.getState()
      if (status === 'anonymous') return
      clearAuth()
      queryClient.clear()
      navigate('/login', { replace: true, state: { expired: true } })
    })
  }, [navigate, queryClient])

  useEffect(() => {
    const { token, status, setAuth, setProfile, clearAuth } = useAuthStore.getState()
    if (!token || status !== 'checking') return

    let cancelled = false

    async function restoreSession(sessionToken: string) {
      try {
        const user = await getMe()
        if (cancelled) return
        try {
          setProfile(await getProfile())
        } catch {
          setProfile(null)
        }
        if (!cancelled) setAuth(user, sessionToken)
      } catch {
        if (!cancelled) clearAuth()
      }
    }

    restoreSession(token)
    return () => {
      cancelled = true
    }
  }, [])
}
