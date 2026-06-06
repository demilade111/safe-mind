import { ArrowIcon, GlobeIcon, MentorIcon, StudentIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'

function MatchCard() {
  const user = useAuthStore((state) => state.user)
  const profile = useAuthStore((state) => state.profile)

  if (user?.role === 'peer_mentor') {
    return (
      <article className="feature-card flex h-full flex-col bg-primary-light">
        <div className="feature-icon bg-primary text-white">
          <StudentIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl text-ink">Students waiting to connect</h2>
        <p className="mt-3 flex-1 text-sm leading-6 text-ink-muted">
          When a student matches your country, language, and program background, they will appear
          here for you to accept.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-white/60 px-5 py-8 text-center">
          <p className="text-sm font-semibold text-ink">No pending requests</p>
          <p className="mt-2 text-xs text-ink-muted">Keep your profile complete to improve matches.</p>
        </div>
        <button type="button" className="primary-button mt-6 w-full">
          Review availability
        </button>
      </article>
    )
  }

  if (user?.role === 'counselor') {
    return (
      <article className="feature-card flex h-full flex-col bg-white">
        <div className="feature-icon bg-primary-dark text-white">
          <MentorIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl text-ink">Upcoming sessions</h2>
        <p className="mt-3 flex-1 text-sm leading-6 text-ink-muted">
          Confirmed bookings and referral requests will show up here once scheduling is live.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-primary/15 bg-surface px-5 py-8 text-center">
          <p className="text-sm font-semibold text-ink">No sessions scheduled</p>
          <p className="mt-2 text-xs text-ink-muted">Your calendar is clear for now.</p>
        </div>
        <button type="button" className="secondary-button mt-6 w-full">
          View calendar
        </button>
      </article>
    )
  }

  return (
    <article className="feature-card relative flex h-full flex-col overflow-hidden bg-white">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-light/80 blur-2xl" aria-hidden="true" />
      <div className="relative">
        <div className="feature-icon bg-primary text-white">
          <GlobeIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl text-ink">Find your peer mentor</h2>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          Get matched with someone from {profile?.homeCountry || 'your home country'} who has
          already navigated life at {profile?.hostUniversity || 'your university'}.
        </p>

        <div className="mt-6 rounded-2xl border border-primary/10 bg-surface p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Match status</p>
              <p className="mt-2 text-sm font-semibold text-ink">Not matched yet</p>
              <p className="mt-1 text-xs text-ink-muted">Typical match time: under 60 seconds</p>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-white px-4 py-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">Ready</p>
              <p className="mt-1 font-display text-xl text-primary">3</p>
              <p className="text-[10px] text-ink-muted">criteria set</p>
            </div>
          </div>
        </div>

        <button type="button" className="primary-button mt-6 w-full">
          Find my match
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}

export default MatchCard
