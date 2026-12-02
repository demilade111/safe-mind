import type { Checkin } from '../api/wellness.api'
import { checkinsByDay, dayKey, moodFor } from '../utils/mood'

function MoodTrend({ history, days }: { history: Checkin[]; days: number }) {
  const byDay = checkinsByDay(history)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const points = Array.from({ length: days }, (_, i) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (days - 1 - i))
    return { date, checkin: byDay.get(dayKey(date)) }
  })

  const labelEvery = days > 14 ? 5 : 1

  return (
    <section className="rounded-3xl border border-primary/10 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">Daily trend</h2>
        <p className="text-xs font-semibold text-ink-muted">1 = very low · 5 = great</p>
      </div>

      <div className="mt-5 flex h-40 items-end gap-1 sm:gap-1.5" role="img" aria-label={`Mood over the last ${days} days`}>
        {points.map(({ date, checkin }) => {
          const mood = moodFor(checkin?.moodScore)
          const height = mood ? `${(mood.value / 5) * 100}%` : '6%'
          return (
            <div key={dayKey(date)} className="flex h-full flex-1 flex-col justify-end">
              <div
                title={`${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}: ${mood?.label ?? 'No check-in'}`}
                className={`w-full rounded-t-md transition-all ${mood ? mood.bar : 'bg-surface-warm'}`}
                style={{ height }}
              />
            </div>
          )
        })}
      </div>

      <div className="mt-2 flex gap-1 sm:gap-1.5">
        {points.map(({ date }, i) => (
          <p key={dayKey(date)} className="flex-1 text-center text-[10px] font-semibold text-ink-muted">
            {i % labelEvery === 0 || i === points.length - 1
              ? days > 7
                ? date.getDate()
                : date.toLocaleDateString([], { weekday: 'narrow' })
              : ''}
          </p>
        ))}
      </div>
    </section>
  )
}

export default MoodTrend
