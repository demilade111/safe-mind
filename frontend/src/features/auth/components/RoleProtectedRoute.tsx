import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import useAuthStore, { type Role } from '../store/authStore'
import ProtectedRoute from './ProtectedRoute'

interface Props {
  children: ReactNode
  allowedRoles: Role[]
}

function RoleGate({ children, allowedRoles }: Props) {
  const role = useAuthStore((s) => s.user?.role)
  if (!role || !allowedRoles.includes(role)) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

function RoleProtectedRoute({ children, allowedRoles }: Props) {
  return (
    <ProtectedRoute requireProfile={false}>
      <RoleGate allowedRoles={allowedRoles}>{children}</RoleGate>
    </ProtectedRoute>
  )
}

export default RoleProtectedRoute
