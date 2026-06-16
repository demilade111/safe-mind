import useAuthStore from '../../auth/store/authStore'

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-primary/10 bg-white px-4 py-3">
      <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">{label}</p>
      <p className="text-xl font-bold text-ink">{value}</p>
      <p className="text-xs text-ink-muted">{sub}</p>
    </div>
  )
}

function StatsRow() {
  const user = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)

  if (user?.role === 'peer_mentor' || user?.role === 'counselor') {
    return (
      <div className="mt-5 grid grid-cols-2 gap-3">
        <StatCard label="Active mentees" value="0" sub="No connections yet" />
        <StatCard label="Availability" value="Open" sub="Visible to students" />
      </div>
    )
  }

  return (
    <div className="mt-5 grid grid-cols-3 gap-3">
      <StatCard label="Check-in streak" value="0 days" sub="Start today" />
      <StatCard label="Peer match" value="Pending" sub="Not matched yet" />
      <StatCard
        label="Languages"
        value={String(profile?.languages?.length ?? 0)}
        sub="On your profile"
      />
    </div>
  )
}

export default StatsRow
