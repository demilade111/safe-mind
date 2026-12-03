import { lazy, Suspense, type ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ProtectedRoute, PublicOnlyRoute, RoleProtectedRoute, useInitAuth } from '@/features/auth'
import { Spinner } from '@/shared/ui/States'

const LandingPage = lazy(() => import('@/features/home/pages/LandingPage'))
const NotFoundPage = lazy(() => import('@/features/home/pages/NotFoundPage'))
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'))
const SignupPage = lazy(() => import('@/features/auth/pages/SignupPage'))
const ProfileSetupPage = lazy(() => import('@/features/auth/pages/ProfileSetupPage'))
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const MentorBrowsePage = lazy(() => import('@/features/matching/pages/MentorBrowsePage'))
const MyMatchesPage = lazy(() => import('@/features/matching/pages/MyMatchesPage'))
const ChatPage = lazy(() => import('@/features/messaging/pages/ChatPage'))
const WellnessPage = lazy(() => import('@/features/wellness/pages/WellnessPage'))
const NotificationsPage = lazy(() => import('@/features/notifications/pages/NotificationsPage'))
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage'))
const CommunityPage = lazy(() => import('@/features/community/pages/CommunityPage'))
const CounselorBrowsePage = lazy(() => import('@/features/counselors/pages/CounselorBrowsePage'))
const BookingsPage = lazy(() => import('@/features/bookings/pages/BookingsPage'))
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage'))
const ModerationQueuePage = lazy(() => import('@/features/admin/pages/ModerationQueuePage'))

const privateRoutes: Array<[string, ReactNode]> = [
  ['/dashboard', <DashboardPage />],
  ['/mentors', <MentorBrowsePage />],
  ['/matches', <MyMatchesPage />],
  ['/chat', <ChatPage />],
  ['/chat/:roomId', <ChatPage />],
  ['/wellness', <WellnessPage />],
  ['/notifications', <NotificationsPage />],
  ['/settings', <SettingsPage />],
  ['/community', <CommunityPage />],
  ['/counselors', <CounselorBrowsePage />],
  ['/bookings', <BookingsPage />],
]

const adminRoutes: Array<[string, ReactNode]> = [
  ['/admin', <AdminDashboardPage />],
  ['/admin/moderation', <ModerationQueuePage />],
]

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <Spinner />
    </div>
  )
}

export function AppRoutes() {
  useInitAuth()

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>} />
        <Route path="/signup" element={<PublicOnlyRoute><SignupPage /></PublicOnlyRoute>} />
        <Route
          path="/profile-setup"
          element={<ProtectedRoute requireProfile={false} onboarding><ProfileSetupPage /></ProtectedRoute>}
        />
        {privateRoutes.map(([path, element]) => (
          <Route key={path} path={path} element={<ProtectedRoute>{element}</ProtectedRoute>} />
        ))}
        {adminRoutes.map(([path, element]) => (
          <Route
            key={path}
            path={path}
            element={<RoleProtectedRoute allowedRoles={['admin']}>{element}</RoleProtectedRoute>}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
