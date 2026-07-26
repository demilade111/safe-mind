import { Navigate } from 'react-router-dom'
import { getToken } from '../../../shared/hooks/useToken'
import useAuthStore from '../store/authStore'

interface Props {
  children: React.ReactNode
  allowedRoles: Array<'student' | 'peer_mentor' | 'counselor' | 'admin'>
}

function RoleProtectedRoute({ children, allowedRoles }: Props) {
  const token = getToken()
  const role = useAuthStore((s) => s.user?.role)

  if (!token) return <Navigate to="/login" replace />
  if (!role || !allowedRoles.includes(role)) return <Navigate to="/dashboard" replace />

  return <>{children}</>
}

export default RoleProtectedRoute
