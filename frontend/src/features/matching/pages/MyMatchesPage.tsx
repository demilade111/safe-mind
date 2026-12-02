import { useState } from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../../../shared/components/AppShell'
import { type MentorProfile } from '../types'
import { MentorAvatar } from '../components/MatchingUi'
import { ArrowIcon } from '../../home/components/icons'
import { useEndMatch, useMyMatch } from '../hooks/useMatching'
import { toMentorProfile } from '../api/matching.api'
import { useRooms } from '../../messaging/hooks/useMessaging'

function MatchCard({ mentor, status, matchId, roomId, onEnd, ending }: {
  mentor: MentorProfile
  status: string
  matchId: string
  roomId?: string
  onEnd: (matchId: string) => void
  ending: boolean
}) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <MentorAvatar name={mentor.fullName} size="lg" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="font-bold text-ink">{mentor.fullName}</p>
            <span>{mentor.flag}</span>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            {mentor.university} · {mentor.programType}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {mentor.languages.map((l) => (
              <span key={l} className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-semibold text-primary">
                {l}
              </span>
            ))}
          </div>
        </div>

        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
          status === 'accepted' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
        }`}>
          {status === 'accepted' ? 'Active' : 'Pending'}
        </span>
      </div>

      {status === 'accepted' ? (
        <div className="mt-4 space-y-2">
          <Link
            to={roomId ? `/chat/${roomId}` : '/chat'}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            Message {mentor.firstName} <ArrowIcon className="h-4 w-4" />
          </Link>
          {confirming ? (
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-surface px-3 py-2 text-xs">
              <span className="text-ink-muted">End this mentorship? Your chat will close.</span>
              <button
                type="button"
                disabled={ending}
                onClick={() => onEnd(matchId)}
                className="font-bold text-red-600 hover:text-red-700 disabled:opacity-50"
              >
                {ending ? 'Ending…' : 'End it'}
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="font-bold text-ink-muted">
                Keep
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="w-full py-1 text-xs font-bold text-ink-muted transition hover:text-red-600"
            >
              End mentorship
            </button>
          )}
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-amber-50/60 px-4 py-3">
          <p className="text-xs font-semibold text-amber-800">
            Request sent to {mentor.firstName}. You'll be notified when they respond.
          </p>
          <button
            type="button"
            disabled={ending}
            onClick={() => onEnd(matchId)}
            className="mt-2 text-xs font-bold text-red-500 transition hover:text-red-700 disabled:opacity-50"
          >
            {ending ? 'Cancelling…' : 'Cancel request'}
          </button>
        </div>
      )}
    </div>
  )
}

function MyMatchesContent() {
  const { data: myMatches = [], isLoading, isError } = useMyMatch()
  const { data: rooms = [] } = useRooms()
  const endMatch = useEndMatch()

  return (
    <div>
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
        <p className="section-label">Peer matching</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">My Matches</h1>
        <p className="mt-2 text-base text-ink-muted">
          {myMatches.length > 0 ? `${myMatches.length} connection${myMatches.length !== 1 ? 's' : ''}` : "People you've connected with"}
        </p>

        {isLoading && (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {!isLoading && (isError || myMatches.length === 0) && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-3xl">🤝</p>
            <p className="font-semibold text-ink">No matches yet</p>
            <p className="text-sm text-ink-muted">Browse mentors and send a match request to get started.</p>
            <Link
              to="/mentors"
              className="mt-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
            >
              Find a mentor
            </Link>
          </div>
        )}

        {!isLoading && myMatches.length > 0 && (
          <div className="mt-8 space-y-4">
            {myMatches.map(({ match, mentor }) => (
              <MatchCard
                key={match.id}
                mentor={toMentorProfile({ ...mentor, matchScore: 0 })}
                status={match.status}
                matchId={match.id}
                roomId={rooms.find((room) => room.matchId === match.id)?.roomId}
                onEnd={(id) => endMatch.mutate(id)}
                ending={endMatch.isPending && endMatch.variables === match.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function MyMatchesPage() {
  return (
    <AppShell>
      <MyMatchesContent />
    </AppShell>
  )
}

export default MyMatchesPage
