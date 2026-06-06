import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { getMe, getProfile } from '../api/auth.api'

export function useInitAuth() {
  const { setAuth, setProfile, clearAuth } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return

    async function restoreSession() {
      try {
        const user = await getMe()
        setAuth(user, localStorage.getItem('token')!)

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
