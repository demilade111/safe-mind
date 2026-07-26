import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LoginPage, ProfileSetupPage, SignupPage } from './features/auth/pages'
import LandingPage from './features/home/pages/LandingPage'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import MentorBrowsePage from './features/matching/pages/MentorBrowsePage'
import MyMatchesPage from './features/matching/pages/MyMatchesPage'
import ChatPage from './features/messaging/pages/ChatPage'
import CommunityPage from './features/community/pages/CommunityPage'
import CounselorBrowsePage from './features/counselors/pages/CounselorBrowsePage'
import BookingsPage from './features/bookings/pages/BookingsPage'
import AdminDashboardPage from './features/admin/pages/AdminDashboardPage'
import ModerationQueuePage from './features/admin/pages/ModerationQueuePage'
import ProtectedRoute from './features/auth/components/ProtectedRoute'
import RoleProtectedRoute from './features/auth/components/RoleProtectedRoute'
import { useInitAuth } from './features/auth/hooks/useInitAuth'
import CrisisResourcesModal from './features/dashboard/components/CrisisResourcesModal'

function AppRoutes() {
  useInitAuth()

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/profile-setup" element={
        <ProtectedRoute><ProfileSetupPage /></ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      } />
      <Route path="/mentors" element={
        <ProtectedRoute><MentorBrowsePage /></ProtectedRoute>
      } />
      <Route path="/matches" element={
        <ProtectedRoute><MyMatchesPage /></ProtectedRoute>
      } />
      <Route path="/chat" element={
        <ProtectedRoute><ChatPage /></ProtectedRoute>
      } />
      <Route path="/chat/:roomId" element={
        <ProtectedRoute><ChatPage /></ProtectedRoute>
      } />
      <Route path="/community" element={
        <ProtectedRoute><CommunityPage /></ProtectedRoute>
      } />
      <Route path="/counselors" element={
        <ProtectedRoute><CounselorBrowsePage /></ProtectedRoute>
      } />
      <Route path="/bookings" element={
        <ProtectedRoute><BookingsPage /></ProtectedRoute>
      } />
      <Route path="/admin" element={
        <RoleProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></RoleProtectedRoute>
      } />
      <Route path="/admin/moderation" element={
        <RoleProtectedRoute allowedRoles={['admin']}><ModerationQueuePage /></RoleProtectedRoute>
      } />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <CrisisResourcesModal />
    </BrowserRouter>
  )
}

export default App
