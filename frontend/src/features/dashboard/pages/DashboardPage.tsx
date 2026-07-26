import { useNavigate, Link } from 'react-router-dom'
import { SidebarContext, useSidebarState } from '../../../shared/hooks/useSidebar'
import DashboardNav from '../components/DashboardNav'
import DashboardHeader from '../components/DashboardHeader'
import StatsRow from '../components/StatsRow'
import MoodCheckIn from '../components/MoodCheckIn'
import QuickActions from '../components/QuickActions'
import MentorPreview from '../components/MentorPreview'
import IncomingRequests from '../components/IncomingRequests'
import useCrisisModal from '../hooks/useCrisisModal'
import { ShieldIcon, ChatIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'
import { useSidebar } from '../../../shared/hooks/useSidebar'

function CrisisCard() {
  const navigate = useNavigate()
  const openCrisisModal = useCrisisModal((s) => s.open)

  return (
    <div className="rounded-2xl bg-primary-dark p-5 text-white">
      <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Need help now?</p>
      <p className="mt-2 text-sm font-bold leading-snug">Support is here when things feel heavy</p>
      <p className="mt-2 text-xs leading-relaxed text-white/70">
        Safe Mind is not a crisis service. If you&apos;re in danger, contact local emergency services.
      </p>
      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={openCrisisModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-white py-2 text-xs font-bold text-primary-dark transition hover:bg-primary-light"
        >
          <ShieldIcon className="h-3.5 w-3.5" />
          Find crisis resources
        </button>
        <button
          type="button"
          onClick={() => navigate('/matches')}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/20 py-2 text-xs font-bold text-white transition hover:bg-white/10"
        >
          <ChatIcon className="h-3.5 w-3.5" />
          Message mentor
        </button>
      </div>
    </div>
  )
}

function AdminHomeCard() {
  return (
    <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
      <p className="section-label">University admin</p>
      <h2 className="mt-1 text-xl font-bold text-ink">Admin Dashboard</h2>
      <p className="mt-2 text-sm text-ink-muted">
        Review anonymized wellness trends and the community moderation queue.
      </p>
      <Link
        to="/admin"
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
      >
        Go to Admin Dashboard
      </Link>
    </div>
  )
}

function DashboardContent() {
  const { collapsed } = useSidebar()
  const user = useAuthStore((s) => s.user)
  const isMentor = user?.role === 'peer_mentor' || user?.role === 'counselor'
  const isAdmin = user?.role === 'admin'
  const showMood = !isMentor && !isAdmin

  return (
    <div
      className="transition-all duration-200"
      style={{ paddingLeft: `max(0px, ${collapsed ? '64px' : '220px'})` }}
    >
      <div className="mx-auto max-w-5xl px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <DashboardHeader />
        <StatsRow />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-8">
            {isAdmin ? <AdminHomeCard /> : isMentor ? <IncomingRequests /> : <MentorPreview />}
            <QuickActions />
          </div>
          <div className="space-y-4">
            {showMood && <MoodCheckIn />}
            <CrisisCard />
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardPage() {
  const sidebarState = useSidebarState()

  return (
    <SidebarContext.Provider value={sidebarState}>
      <div className="min-h-screen bg-surface">
        <DashboardNav />
        <DashboardContent />
      </div>
    </SidebarContext.Provider>
  )
}

export default DashboardPage
