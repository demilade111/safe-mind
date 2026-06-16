import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { type MentorProfile } from '../data/mockMentors'
import { MentorAvatar, CloseIcon } from '../components/MatchingUi'
import { CheckIcon, ArrowIcon } from '../../home/components/icons'
import MentorProfileModal from '../components/MentorProfileModal'
import MatchConfirmModal from '../components/MatchConfirmModal'
import { useMentors, useSelectMentor, useMyMatch } from '../hooks/useMatching'

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : score >= 75
      ? 'bg-primary-light text-primary border-primary/20'
      : 'bg-stone-50 text-stone-600 border-stone-200'

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold ${color}`}>
      <svg className="h-2.5 w-2.5 fill-current" viewBox="0 0 8 8" aria-hidden="true">
        <circle cx="4" cy="4" r="4" />
      </svg>
      {score}% match
    </span>
  )
}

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
    <article
      className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_24px_60px_-32px_rgba(22,59,48,0.35)]"
      onClick={() => onView(mentor)}
    >
      <div className="relative flex flex-col items-center bg-gradient-to-b from-[#e8f5f0] to-white px-6 pb-6 pt-8">
        <MentorAvatar name={mentor.fullName} size="xl" />

        <div className="mt-4 text-center">
          <h2 className="text-lg font-bold text-ink">{mentor.fullName}</h2>
          <p className="mt-0.5 text-sm text-ink-muted">@{mentor.displayName}</p>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">{mentor.flag}</span>
          <span className="text-sm font-semibold text-ink">{mentor.country}</span>
        </div>

        <div className="absolute right-4 top-4">
          <ScoreBadge score={mentor.matchScore} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
            {mentor.universityShort}
          </span>
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
            {mentor.programType}
          </span>
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
            Since {mentor.arrivalYear}
          </span>
          {mentor.languages.map((lang) => (
            <span key={lang} className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">
              {lang}
            </span>
          ))}
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">{mentor.bio}</p>

        <div className="mt-5 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          {isCurrentMatch ? (
            <div className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold ${
              matchStatus === 'accepted'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700'
            }`}>
              {matchStatus === 'accepted' ? '✓ Matched' : '⏳ Request pending'}
            </div>
          ) : (
            <>
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition hover:border-stone-300 hover:bg-stone-50"
                aria-label="Skip"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onMatchClick(mentor)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
              >
                <CheckIcon className="h-4 w-4" />
                Match with {mentor.firstName}
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

function MentorBrowsePage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [viewingProfile, setViewingProfile] = useState<MentorProfile | null>(null)
  const [pendingMatch, setPendingMatch] = useState<MentorProfile | null>(null)

  const { data: mentors = [], isLoading, isError } = useMentors()
  const { data: myMatches = [] } = useMyMatch()
  const selectMentor = useSelectMentor()

  const matchMap = Object.fromEntries(myMatches.map(({ match, mentor }) => [mentor.userId, match.status]))

  const filterOptions = ['All', ...new Set(mentors.map((m) => m.country))].slice(0, 7)

  const filtered =
    activeFilter === 'All'
      ? mentors
      : mentors.filter((m) => m.country === activeFilter)

  const handleMatchFromProfile = (mentor: MentorProfile) => {
    setViewingProfile(null)
    setPendingMatch(mentor)
  }

  const handleConfirmMatch = () => {
    if (!pendingMatch) return
    selectMentor.mutate(pendingMatch.id, { onSuccess: () => setPendingMatch(null) })
  }

  return (
    <main className="min-h-screen bg-surface">
      <header className="sticky top-0 z-20 border-b border-primary/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" />
            <span className="font-display text-lg font-bold text-primary-dark">Safe Mind</span>
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition hover:text-primary"
          >
            <ArrowIcon className="h-4 w-4 rotate-180" />
            Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">Peer matching</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Find Your Mentor
            </h1>
            <p className="mt-2 text-base text-ink-muted">
              People who've already walked the path you're on
            </p>
          </div>
          <p className="text-sm font-semibold text-ink-muted">
            {filtered.length} mentor{filtered.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-[0_4px_14px_-6px_rgba(26,107,74,0.6)]'
                  : 'border border-primary/15 bg-white text-ink-muted hover:border-primary/30 hover:text-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {isLoading && (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {isError && (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <p className="font-semibold text-ink">Could not load mentors</p>
            <p className="text-sm text-ink-muted">Check that the backend is running and try again.</p>
          </div>
        )}

        {!isLoading && !isError && filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                matchStatus={matchMap[mentor.id]}
                onView={setViewingProfile}
                onMatchClick={setPendingMatch}
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-2xl">🔍</p>
            <p className="font-semibold text-ink">No mentors from {activeFilter} yet</p>
            <p className="text-sm text-ink-muted">More mentors join every week. Try a different filter.</p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-bold text-primary transition hover:bg-primary-light"
            >
              Show all mentors
            </button>
          </div>
        )}
      </div>

      {viewingProfile && (
        <MentorProfileModal
          mentor={viewingProfile}
          onClose={() => setViewingProfile(null)}
          onMatch={handleMatchFromProfile}
          onSkip={() => setViewingProfile(null)}
        />
      )}

      {pendingMatch && (
        <MatchConfirmModal
          mentor={pendingMatch}
          onConfirm={handleConfirmMatch}
          onCancel={() => setPendingMatch(null)}
        />
      )}
    </main>
  )
}

export default MentorBrowsePage
