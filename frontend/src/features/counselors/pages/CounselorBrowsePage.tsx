import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { ArrowIcon } from '../../home/components/icons'
import { MentorAvatar } from '../../matching/components/MatchingUi'
import { useCounselors } from '../hooks/useCounselors'
import { type Counselor } from '../api/counselors.api'
import BookSessionModal from '../../bookings/components/BookSessionModal'

function CounselorCard({ counselor, onBook }: { counselor: Counselor; onBook: (counselor: Counselor) => void }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
      <div className="flex flex-col items-center bg-gradient-to-b from-[#e8f5f0] to-white px-6 pb-6 pt-8">
        <MentorAvatar name={counselor.fullName} size="xl" />
        <div className="mt-4 text-center">
          <h2 className="text-lg font-bold text-ink">{counselor.fullName}</h2>
          <p className="mt-0.5 text-sm text-ink-muted">
            {counselor.yearsOfExperience ?? 0} years of experience
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <div className="flex flex-wrap gap-2">
          {(counselor.specialties ?? []).map((specialty) => (
            <span key={specialty} className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">
              {specialty}
            </span>
          ))}
        </div>

        {counselor.bio && (
          <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">{counselor.bio}</p>
        )}

        <button
          type="button"
          onClick={() => onBook(counselor)}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
        >
          Book session
        </button>
      </div>
    </article>
  )
}

function CounselorBrowsePage() {
  const { data: counselors = [], isLoading, isError } = useCounselors()
  const [booking, setBooking] = useState<Counselor | null>(null)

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
        <p className="section-label">Licensed support</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Browse Counselors</h1>
        <p className="mt-2 text-base text-ink-muted">
          Multicultural, licensed counselors you can book a session with
        </p>

        {isLoading && (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {isError && (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <p className="font-semibold text-ink">Could not load counselors</p>
            <p className="text-sm text-ink-muted">Check that the backend is running and try again.</p>
          </div>
        )}

        {!isLoading && !isError && counselors.length > 0 && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {counselors.map((counselor) => (
              <CounselorCard key={counselor.id} counselor={counselor} onBook={setBooking} />
            ))}
          </div>
        )}

        {!isLoading && !isError && counselors.length === 0 && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-2xl">🧑‍⚕️</p>
            <p className="font-semibold text-ink">No counselors available yet</p>
          </div>
        )}
      </div>

      {booking && <BookSessionModal counselor={booking} onClose={() => setBooking(null)} />}
    </main>
  )
}

export default CounselorBrowsePage
