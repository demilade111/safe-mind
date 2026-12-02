import { useState } from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../../../shared/components/AppShell'
import PageHeader from '../../../shared/components/PageHeader'
import { ErrorState, Spinner } from '../../../shared/components/States'
import MoodCheckIn from '../../dashboard/components/MoodCheckIn'
import useCrisisModal from '../../dashboard/hooks/useCrisisModal'
import { useCheckinHistory } from '../hooks/useWellness'
import MoodCalendar from '../components/MoodCalendar'
import MoodBreakdown from '../components/MoodBreakdown'
import MoodTrend from '../components/MoodTrend'
import { averageMood, currentStreak, hasCheckedInToday, moodFor, withinDays } from '../utils/mood'

const RANGES = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
]

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-white px-4 py-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      <p className="mt-0.5 text-xs text-ink-muted">{hint}</p>
    </div>
  )
}

function HeavyWeekCard() {
  const openCrisis = useCrisisModal((s) => s.open)
  return (
    <div className="rounded-3xl border border-accent/30 bg-accent-light/60 p-5 sm:p-6">
      <p className="text-lg font-bold text-ink">It looks like this week has been heavy 💛</p>
      <p className="mt-1 text-sm text-ink-muted">
        You don&apos;t have to carry it alone. Talking to someone who has been there can help.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to="/chat" className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark">
          Message your mentor
        </Link>
        <button
          type="button"
          onClick={openCrisis}
          className="rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50"
        >
          Find crisis support
        </button>
      </div>
    </div>
  )
}

function WellnessPage() {
  const [range, setRange] = useState(RANGES[1])
  const { data: history = [], isLoading, isError } = useCheckinHistory()

  const inRange = withinDays(history, range.days)
  const lastWeek = withinDays(history, 7)
  const streak = currentStreak(history)
  const average = averageMood(inRange)
  const averageLevel = moodFor(average)
  const weekAverage = averageMood(lastWeek)
  const checkedInToday = !!hasCheckedInToday(history)

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
        <PageHeader
          eyebrow="Wellness"
          title="Your mood insights"
          description="Private to you. Patterns from your daily check-ins, so you can spot hard stretches early."
          action={
            <div className="inline-flex rounded-full border border-primary/10 bg-white p-1">
              {RANGES.map((option) => (
                <button
                  key={option.days}
                  type="button"
                  onClick={() => setRange(option)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    range.days === option.days ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          }
        />

        {isLoading && <Spinner />}
        {isError && <div className="mt-6"><ErrorState message="Could not load your check-ins. Please try again." /></div>}

        {!isLoading && !isError && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat label="Streak" value={`${streak} ${streak === 1 ? 'day' : 'days'}`} hint={checkedInToday ? 'Checked in today' : 'Check in to keep it going'} />
              <Stat
                label="Average mood"
                value={averageLevel ? `${averageLevel.emoji} ${average}` : '—'}
                hint={averageLevel ? `${averageLevel.label} over ${range.label}` : 'No check-ins yet'}
              />
              <Stat label="Check-ins" value={String(inRange.length)} hint={`In the last ${range.label}`} />
            </div>

            {weekAverage !== null && weekAverage <= 2 && lastWeek.length >= 3 && <HeavyWeekCard />}

            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="space-y-6">
                {!checkedInToday && <MoodCheckIn compact />}
                <MoodTrend history={history} days={range.days === 7 ? 7 : 14} />
                <MoodCalendar history={history} />
              </div>
              <div className="space-y-6">
                <MoodBreakdown history={inRange} rangeLabel={range.label} />
                <section className="rounded-3xl border border-primary/10 bg-white p-5 sm:p-6">
                  <h2 className="text-lg font-bold text-ink">Recent check-ins</h2>
                  {history.length === 0 ? (
                    <p className="mt-3 text-sm text-ink-muted">Your first check-in will appear here.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-primary/5">
                      {history.slice(0, 8).map((checkin) => {
                        const mood = moodFor(checkin.moodScore)
                        return (
                          <li key={checkin.id} className="flex gap-3 py-3">
                            <span className="text-xl" aria-hidden="true">{mood?.emoji}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <p className="text-sm font-bold text-ink">{mood?.label}</p>
                                <p className="shrink-0 text-xs text-ink-muted">
                                  {new Date(checkin.checkedInAt).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                                </p>
                              </div>
                              {checkin.note && <p className="mt-0.5 text-sm text-ink-muted">{checkin.note}</p>}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}

export default WellnessPage
