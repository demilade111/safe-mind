import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import FullPageLoader from './FullPageLoader'

function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const status = useAuthStore((s) => s.status)
  const hasProfile = useAuthStore((s) => s.profile !== null)

  if (status === 'checking') return <FullPageLoader />
  if (status === 'authenticated') return <Navigate to={hasProfile ? '/dashboard' : '/profile-setup'} replace />

  return <>{children}</>
}

export default PublicOnlyRoute
