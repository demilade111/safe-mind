import { useState } from 'react'
import { Link } from 'react-router-dom'
import { type MentorProfile } from '../../matching/data/mockMentors'
import { MentorAvatar } from '../../matching/components/MatchingUi'
import { ArrowIcon, CheckIcon } from '../../home/components/icons'
import MatchConfirmModal from '../../matching/components/MatchConfirmModal'
import MentorProfileModal from '../../matching/components/MentorProfileModal'
import { useMentors, useSelectMentor, useMyMatch } from '../../matching/hooks/useMatching'

function MentorCard({
  mentor,
  matchStatus,
  onView,
  onMatchClick,
}: {
  mentor: MentorProfile
  matchStatus?: string
  onView: (mentor: MentorProfile) => void
  onMatchClick: (mentor: MentorProfile) => void
}) {
  const isCurrentMatch = matchStatus !== undefined

  return (
    <div
      className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-primary/10 bg-white p-4 transition hover:border-primary/20 hover:shadow-[0_8px_30px_-12px_rgba(22,59,48,0.2)]"
      onClick={() => onView(mentor)}
    >
      <MentorAvatar name={mentor.fullName} size="lg" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-ink">{mentor.fullName}</p>
          <span>{mentor.flag}</span>
        </div>
        <p className="mt-0.5 text-xs text-ink-muted">
          {mentor.universityShort} · {mentor.programType} · since {mentor.arrivalYear}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {mentor.languages.slice(0, 2).map((l) => (
            <span key={l} className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-semibold text-primary">
              {l}
            </span>
          ))}
        </div>
      </div>

      {isCurrentMatch ? (
        <span
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${
            matchStatus === 'accepted'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-amber-50 text-amber-700'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {matchStatus === 'accepted' ? 'Matched' : 'Pending'}
        </span>
      ) : (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onMatchClick(mentor) }}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-white transition hover:bg-primary-dark"
        >
          <CheckIcon className="h-3.5 w-3.5" />
          Match
        </button>
      )}
    </div>
  )
}

function MentorPreview() {
  const [viewingProfile, setViewingProfile] = useState<MentorProfile | null>(null)
  const [pending, setPending] = useState<MentorProfile | null>(null)

  const { data: mentors = [], isLoading } = useMentors()
  const { data: myMatches = [] } = useMyMatch()
  const selectMentor = useSelectMentor()

  const matchMap = Object.fromEntries(myMatches.map(({ match, mentor }) => [mentor.userId, match.status]))

  const handleMatchFromProfile = (mentor: MentorProfile) => {
    setViewingProfile(null)
    setPending(mentor)
  }

  const handleConfirm = () => {
    if (!pending) return
    selectMentor.mutate(pending.id, { onSuccess: () => setPending(null) })
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <p className="section-label">Top matches</p>
          <h2 className="mt-1 text-lg font-bold text-ink">People who get where you&apos;re from</h2>
        </div>
        <Link to="/mentors" className="inline-flex items-center gap-1 text-sm font-bold text-primary transition hover:gap-2">
          See all <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {isLoading && (
          <div className="flex justify-center py-6">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
        {mentors.slice(0, 3).map((mentor) => (
          <MentorCard
            key={mentor.id}
            mentor={mentor}
            matchStatus={matchMap[mentor.id]}
            onView={setViewingProfile}
            onMatchClick={setPending}
          />
        ))}
      </div>

      {viewingProfile && (
        <MentorProfileModal
          mentor={viewingProfile}
          onClose={() => setViewingProfile(null)}
          onMatch={handleMatchFromProfile}
        />
      )}

      {pending && (
        <MatchConfirmModal
          mentor={pending}
          onConfirm={handleConfirm}
          onCancel={() => setPending(null)}
        />
      )}
    </section>
  )
}

export default MentorPreview
