import type { Checkin } from '../api/wellness.api'
import { moodDistribution } from '../utils/mood'

function MoodBreakdown({ history, rangeLabel }: { history: Checkin[]; rangeLabel: string }) {
  const distribution = moodDistribution(history)
  const dominant = [...distribution].sort((a, b) => b.count - a.count)[0]

  return (
    <section className="rounded-3xl border border-primary/10 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">Mood breakdown</h2>
        <p className="text-xs font-semibold text-ink-muted">{rangeLabel}</p>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3">
        <span className="text-3xl" aria-hidden="true">{dominant?.count ? dominant.mood.emoji : '🌱'}</span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">Most common</p>
          <p className="font-bold text-ink">{dominant?.count ? dominant.mood.label : 'No check-ins yet'}</p>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {[...distribution].reverse().map(({ mood, count, percent }) => (
          <li key={mood.value} className="flex items-center gap-3">
            <span className="w-6 text-center text-lg" aria-hidden="true">{mood.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between text-xs">
                <span className="font-semibold text-ink">{mood.label}</span>
                <span className="text-ink-muted">
                  {count} · {percent}%
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-warm">
                <div className={`h-full rounded-full ${mood.bar}`} style={{ width: `${percent}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MoodBreakdown
