import useAuthStore from '../../auth/store/authStore'
import { useCheckinHistory } from '../../wellness/hooks/useWellness'
import { currentStreak } from '../../wellness/utils/mood'
import { useMyMatch, useIncomingRequests } from '../../matching/hooks/useMatching'
import { useRooms } from '../../messaging/hooks/useMessaging'

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-2xl border border-primary/10 bg-white px-3 py-3 sm:px-4">
      <p className="text-[10px] font-bold uppercase leading-tight tracking-wider text-ink-muted sm:tracking-widest">{label}</p>
      <p className="text-base font-bold leading-tight text-ink sm:text-xl">{value}</p>
      <p className="text-[11px] leading-snug text-ink-muted sm:text-xs">{sub}</p>
    </div>
  )
}

function MentorStats() {
  const profile = useAuthStore((s) => s.profile)
  const { data: rooms = [] } = useRooms()
  const { data: incoming = [] } = useIncomingRequests()
  const available = profile?.isAvailableAsMentor ?? false

  return (
    <div className="mt-5 grid grid-cols-3 gap-3">
      <StatCard label="Active mentees" value={String(rooms.length)} sub={rooms.length ? 'Open conversations' : 'No connections yet'} />
      <StatCard label="Requests" value={String(incoming.length)} sub={incoming.length ? 'Waiting for you' : 'All caught up'} />
      <StatCard label="Availability" value={available ? 'Open' : 'Paused'} sub={available ? 'Visible to students' : 'Hidden from matching'} />
    </div>
  )
}

function StudentStats() {
  const { data: history = [] } = useCheckinHistory()
  const { data: matches = [] } = useMyMatch()
  const streak = currentStreak(history)
  const accepted = matches.find((m) => m.match.status === 'accepted')
  const pending = matches.find((m) => m.match.status === 'pending')

  const matchValue = accepted ? 'Matched' : pending ? 'Pending' : 'None yet'
  const matchSub = accepted
    ? `With ${accepted.mentor.displayName || accepted.mentor.fullName.split(' ')[0]}`
    : pending
      ? 'Waiting on a mentor'
      : 'Browse mentors to start'

  return (
    <div className="mt-5 grid grid-cols-3 gap-3">
      <StatCard label="Check-in streak" value={`${streak} ${streak === 1 ? 'day' : 'days'}`} sub={streak ? 'Keep it going' : 'Start today'} />
      <StatCard label="Peer match" value={matchValue} sub={matchSub} />
      <StatCard label="Check-ins" value={String(history.length)} sub="All time" />
    </div>
  )
}

function StatsRow() {
  const role = useAuthStore((s) => s.user?.role)
  if (role === 'admin' || role === 'counselor') return null
  if (role === 'peer_mentor') return <MentorStats />
  return <StudentStats />
}

export default StatsRow
