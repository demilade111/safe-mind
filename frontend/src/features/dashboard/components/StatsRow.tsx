import useAuthStore from '../../auth/store/authStore'

const studentStats = [
  { label: 'Check-in streak', value: '0 days', detail: 'Start today' },
  { label: 'Peer match', value: 'Pending', detail: 'Not matched yet' },
  { label: 'Languages', value: '0', detail: 'On your profile' },
]

const mentorStats = [
  { label: 'Active mentees', value: '0', detail: 'No connections yet' },
  { label: 'Response rate', value: '—', detail: 'Reply within 24h' },
  { label: 'Availability', value: 'Open', detail: 'Visible to students' },
]

function StatsRow() {
  const user = useAuthStore((state) => state.user)
  const profile = useAuthStore((state) => state.profile)

  const stats =
    user?.role === 'peer_mentor' || user?.role === 'counselor'
      ? mentorStats
      : studentStats.map((item) =>
          item.label === 'Languages'
            ? { ...item, value: String(profile?.languages?.length ?? 0), detail: 'On your profile' }
            : item,
        )

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, detail }) => (
        <article
          key={label}
          className="rounded-2xl border border-primary/10 bg-white p-5 shadow-[0_12px_40px_-28px_rgba(22,59,48,0.35)]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">{label}</p>
          <p className="mt-3 font-display text-2xl text-ink">{value}</p>
          <p className="mt-1 text-xs text-ink-muted">{detail}</p>
        </article>
      ))}
    </div>
  )
}

export default StatsRow
