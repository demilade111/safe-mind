import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LoginPage, ProfileSetupPage, SignupPage } from './features/auth/pages'
import LandingPage from './features/home/pages/LandingPage'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import MentorBrowsePage from './features/matching/pages/MentorBrowsePage'
import MyMatchesPage from './features/matching/pages/MyMatchesPage'
import ChatPage from './features/messaging/pages/ChatPage'
import CommunityPage from './features/community/pages/CommunityPage'
import ProtectedRoute from './features/auth/components/ProtectedRoute'
import { useInitAuth } from './features/auth/hooks/useInitAuth'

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
      <Route path="/chat/:roomId" element={
        <ProtectedRoute><ChatPage /></ProtectedRoute>
      } />
      <Route path="/community" element={
        <ProtectedRoute><CommunityPage /></ProtectedRoute>
      } />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
