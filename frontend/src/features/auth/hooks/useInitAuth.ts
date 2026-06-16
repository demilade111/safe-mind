import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { getMe, getProfile } from '../api/auth.api'
import { getToken } from '../../../shared/hooks/useToken'

export function useInitAuth() {
  const { setAuth, setProfile, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const token = getToken()
    if (!token) return

    async function restoreSession() {
      try {
        const user = await getMe()
        setAuth(user, getToken()!)

        try {
          const profile = await getProfile()
          setProfile(profile)
        } catch {
          navigate('/profile-setup')
        }
      } catch {
        clearAuth()
        navigate('/login')
      }
    }

    restoreSession()
  }, [])
}
