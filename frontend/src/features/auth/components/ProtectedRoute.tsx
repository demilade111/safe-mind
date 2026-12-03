import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import FullPageLoader from './FullPageLoader'

interface Props {
  children: ReactNode
  requireProfile?: boolean
  onboarding?: boolean
}

function ProtectedRoute({ children, requireProfile = true, onboarding = false }: Props) {
  const status = useAuthStore((s) => s.status)
  const hasProfile = useAuthStore((s) => s.profile !== null)
  const location = useLocation()

  if (status === 'checking') return <FullPageLoader />
  if (status === 'anonymous') return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (onboarding && hasProfile) return <Navigate to="/dashboard" replace />
  if (requireProfile && !hasProfile) return <Navigate to="/profile-setup" replace />

  return <>{children}</>
}

export default ProtectedRoute
