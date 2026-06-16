import useAuthStore from '../../auth/store/authStore'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function DashboardHeader() {
  const profile = useAuthStore((s) => s.profile)
  const user = useAuthStore((s) => s.user)

  const name = profile?.fullName?.split(' ')[0] || user?.email?.split('@')[0] || 'there'
  const subtitle =
    user?.role === 'peer_mentor'
      ? 'Students from your background are looking for someone who gets it.'
      : user?.role === 'counselor'
        ? 'Review sessions, respond to referrals, and support students.'
        : 'Connect with a peer mentor, check in, and take care of yourself.'

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink sm:text-3xl">
        {getGreeting()}, {name} 👋
      </h1>
      <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {profile?.homeCountry && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-3 py-1 text-xs font-semibold text-ink">
            🌍 {profile.homeCountry}
          </span>
        )}
        {profile?.hostUniversity && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-3 py-1 text-xs font-semibold text-ink">
            🎓 {profile.hostUniversity}
          </span>
        )}
        {profile?.programType && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-3 py-1 text-xs font-semibold text-ink capitalize">
            {profile.programType}
          </span>
        )}
      </div>
    </div>
  )
}

export default DashboardHeader
