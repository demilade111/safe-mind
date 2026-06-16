import { Link } from 'react-router-dom'
import { MentorAvatar } from '../../matching/components/MatchingUi'
import { ArrowIcon } from '../../home/components/icons'
import { useIncomingRequests, useRespondToMatch } from '../../matching/hooks/useMatching'
import { type IncomingRequest } from '../../matching/api/matching.api'

const countryFlags: Record<string, string> = {
  Nigeria: '🇳🇬', India: '🇮🇳', Brazil: '🇧🇷', Ghana: '🇬🇭',
  Kenya: '🇰🇪', China: '🇨🇳', Pakistan: '🇵🇰', Bangladesh: '🇧🇩',
  Mexico: '🇲🇽', Colombia: '🇨🇴', Egypt: '🇪🇬', Ethiopia: '🇪🇹',
  Indonesia: '🇮🇩', Philippines: '🇵🇭', Vietnam: '🇻🇳', Turkey: '🇹🇷',
  'South Africa': '🇿🇦', Argentina: '🇦🇷', Ukraine: '🇺🇦', Poland: '🇵🇱',
  Nepal: '🇳🇵', 'Sri Lanka': '🇱🇰', Myanmar: '🇲🇲', Tanzania: '🇹🇿',
}

function RequestCard({ request, onRespond }: { request: IncomingRequest; onRespond: (matchId: string, action: 'accept' | 'decline') => void }) {
  const { match, student } = request
  const flag = countryFlags[student.homeCountry] ?? '🌍'

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-4 transition hover:border-primary/20 hover:shadow-[0_8px_30px_-12px_rgba(22,59,48,0.2)]">
      <MentorAvatar name={student.fullName} size="lg" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-ink">{student.fullName}</p>
          <span>{flag}</span>
        </div>
        <p className="mt-0.5 text-xs text-ink-muted">
          {student.hostUniversity ?? 'Unknown'} · {student.programType ?? 'Student'}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {(student.languages ?? []).slice(0, 2).map((l) => (
            <span key={l} className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-semibold text-primary">
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-1.5">
        <button
          type="button"
          onClick={() => onRespond(match.id, 'accept')}
          className="rounded-xl bg-primary px-3 py-1.5 text-xs font-bold text-white transition hover:bg-primary-dark"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => onRespond(match.id, 'decline')}
          className="rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-bold text-stone-500 transition hover:bg-stone-50"
        >
          Decline
        </button>
      </div>
    </div>
  )
}

function IncomingRequests() {
  const { data: requests = [], isLoading } = useIncomingRequests()
  const respond = useRespondToMatch()

  const handleRespond = (matchId: string, action: 'accept' | 'decline') => {
    respond.mutate({ matchId, action })
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <p className="section-label">Incoming requests</p>
          <h2 className="mt-1 text-lg font-bold text-ink">Students who want your guidance</h2>
        </div>
        <Link to="/matches" className="inline-flex items-center gap-1 text-sm font-bold text-primary transition hover:gap-2">
          See all <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {isLoading && (
          <div className="flex justify-center py-6">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {!isLoading && requests.length === 0 && (
          <div className="rounded-2xl border border-dashed border-primary/20 bg-white px-6 py-8 text-center">
            <p className="text-2xl">🤝</p>
            <p className="mt-2 text-sm font-semibold text-ink">No requests yet</p>
            <p className="mt-1 text-xs text-ink-muted">Students who match with you will appear here.</p>
          </div>
        )}

        {requests.slice(0, 3).map((req) => (
          <RequestCard key={req.match.id} request={req} onRespond={handleRespond} />
        ))}
      </div>
    </section>
  )
}

export default IncomingRequests
