import { GlobeIcon, LocationIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function DashboardHeader() {
  const profile = useAuthStore((state) => state.profile)
  const user = useAuthStore((state) => state.user)

  const displayName = profile?.displayName || user?.email?.split('@')[0] || 'there'
  const roleLabel =
    user?.role === 'peer_mentor'
      ? 'Peer mentor'
      : user?.role === 'counselor'
        ? 'Counselor'
        : 'Student'

  return (
    <section className="hero-glow rounded-[2rem] border border-primary/10 p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="section-label">Your space</p>
          <h1 className="mt-4 text-3xl text-ink sm:text-4xl">
            {getGreeting()}, {displayName}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted">
            {user?.role === 'peer_mentor'
              ? 'Students from your background are looking for someone who understands the journey abroad.'
              : user?.role === 'counselor'
                ? 'Review sessions, respond to referrals, and support students who need professional care.'
                : 'Take a moment to check in, connect with your peer mentor, and stay on top of your wellbeing.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-primary-dark">
            {roleLabel}
          </span>
          {profile?.homeCountry && (
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/70 px-4 py-2 text-sm font-semibold text-ink">
              <GlobeIcon className="h-4 w-4 text-primary" />
              {profile.homeCountry}
            </span>
          )}
          {profile?.hostUniversity && (
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/70 px-4 py-2 text-sm font-semibold text-ink">
              <LocationIcon className="h-4 w-4 text-primary" />
              {profile.hostUniversity}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

export default DashboardHeader
