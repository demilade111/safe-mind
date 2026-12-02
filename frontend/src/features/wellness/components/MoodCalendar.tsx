import type { Checkin } from '../api/wellness.api'
import { calendarWeeks, checkinsByDay, dayKey, moodFor, MOODS } from '../utils/mood'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function MoodCalendar({ history, weeks = 5 }: { history: Checkin[]; weeks?: number }) {
  const byDay = checkinsByDay(history)
  const grid = calendarWeeks(weeks)
  const todayKey = dayKey(new Date())
  const now = new Date()

  return (
    <section className="rounded-3xl border border-primary/10 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">Mood calendar</h2>
        <p className="text-xs font-semibold text-ink-muted">Last {weeks} weeks</p>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2">
        {WEEKDAYS.map((day) => (
          <p key={day} className="text-center text-[10px] font-bold uppercase tracking-wider text-ink-muted">
            {day}
          </p>
        ))}
        {grid.flat().map((date) => {
          const key = dayKey(date)
          const checkin = byDay.get(key)
          const mood = moodFor(checkin?.moodScore)
          const isFuture = date > now
          const isToday = key === todayKey
          const label = date.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })

          return (
            <div
              key={key}
              title={mood ? `${label}: ${mood.label}` : label}
              aria-label={mood ? `${label}: ${mood.label}` : `${label}: no check-in`}
              className={`flex aspect-square items-center justify-center rounded-xl text-base sm:text-lg ${
                mood ? mood.cell : isFuture ? 'bg-transparent' : 'bg-surface-warm/70'
              } ${isToday ? 'ring-2 ring-primary ring-offset-2' : ''}`}
            >
              {mood ? (
                <span aria-hidden="true">{mood.emoji}</span>
              ) : (
                !isFuture && <span className="text-[10px] font-semibold text-ink-muted/60">{date.getDate()}</span>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
        {MOODS.map((mood) => (
          <span key={mood.value} className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
            <span className={`h-3 w-3 rounded ${mood.cell}`} />
            {mood.label}
          </span>
        ))}
      </div>
    </section>
  )
}

export default MoodCalendar
