import DashboardNav from '../components/DashboardNav'
import DashboardHeader from '../components/DashboardHeader'
import StatsRow from '../components/StatsRow'
import MatchCard from '../components/MatchCard'
import MoodCheckIn from '../components/MoodCheckIn'
import QuickActions from '../components/QuickActions'
import SupportStrip from '../components/SupportStrip'
import useAuthStore from '../../auth/store/authStore'

function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const showMoodCheckIn = user?.role !== 'counselor'

  return (
    <main className="min-h-screen bg-surface">
      <DashboardNav />

      <div className="section-shell py-8 lg:py-10">
        <DashboardHeader />
        <StatsRow />

        <div className="mt-8 grid gap-5 lg:grid-cols-5">
          <div className={showMoodCheckIn ? 'lg:col-span-3' : 'lg:col-span-5'}>
            <MatchCard />
          </div>
          {showMoodCheckIn && (
            <div className="lg:col-span-2">
              <MoodCheckIn />
            </div>
          )}
        </div>

        <div className="mt-10">
          <QuickActions />
        </div>

        <SupportStrip />
      </div>
    </main>
  )
}

export default DashboardPage
