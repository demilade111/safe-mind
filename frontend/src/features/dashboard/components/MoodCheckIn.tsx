import { useState } from 'react'
import { MoodIcon } from '../../home/components/icons'
import { useSubmitCheckin, useCheckinHistory } from '../../wellness/hooks/useWellness'

const moodLevels = [
  { value: 1, label: 'Very low', tone: 'border-stone-300 bg-stone-100 text-stone-700' },
  { value: 2, label: 'Low',      tone: 'border-stone-300 bg-stone-200 text-stone-700' },
  { value: 3, label: 'Okay',     tone: 'border-accent/30 bg-accent-light text-ink' },
  { value: 4, label: 'Good',     tone: 'border-primary/20 bg-primary-light text-primary-dark' },
  { value: 5, label: 'Great',    tone: 'border-primary/30 bg-primary text-white' },
]

function isToday(dateStr: string) {
  const d = new Date(dateStr)
  const now = new Date()
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  )
}

function MoodCheckIn() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)

  const { data: history = [] } = useCheckinHistory()
  const submit = useSubmitCheckin()

  const todayCheckin = history.find((c) => isToday(c.checkedInAt))
  const todayScore = todayCheckin?.moodScore ?? null
  const todayLabel = moodLevels.find((m) => m.value === todayScore)?.label

  const handleSave = () => {
    if (!selectedMood) return
    submit.mutate({ moodScore: selectedMood })
  }

  return (
    <article className="feature-card flex h-full flex-col bg-accent-light/70">
      <div className="feature-icon bg-white text-primary">
        <MoodIcon className="h-6 w-6" />
      </div>
      <h2 className="mt-5 text-2xl text-ink">How are you feeling today?</h2>
      <p className="mt-3 text-sm leading-6 text-ink-muted">
        A quick daily check-in helps you notice patterns before they become harder to manage.
      </p>

      {todayCheckin ? (
        <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl border border-primary/15 bg-white/70 py-6 text-center">
          <p className="text-3xl">{todayScore && todayScore >= 4 ? '😊' : todayScore === 3 ? '😐' : '😔'}</p>
          <p className="font-bold text-ink">You checked in today</p>
          <p className="text-sm text-ink-muted">Feeling {todayLabel?.toLowerCase()}. See you tomorrow.</p>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-5 gap-2">
            {moodLevels.map(({ value, label, tone }) => {
              const isSelected = selectedMood === value
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedMood(value)}
                  className={`flex min-h-[4.5rem] flex-col items-center justify-center rounded-xl border px-1 py-2 text-center transition ${
                    isSelected
                      ? `${tone} ring-2 ring-primary/20 scale-[1.02]`
                      : 'border-white/80 bg-white/80 text-ink-muted hover:border-accent/40 hover:bg-white'
                  }`}
                >
                  <span className="font-display text-lg leading-none text-current">{value}</span>
                  <span className="mt-1 text-[10px] font-bold leading-tight">{label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-accent/20 bg-white/70 px-4 py-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Today</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {selectedMood
                  ? moodLevels.find((m) => m.value === selectedMood)?.label
                  : 'Not checked in yet'}
              </p>
            </div>
            <button
              type="button"
              disabled={!selectedMood || submit.isPending}
              onClick={handleSave}
              className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submit.isPending ? 'Saving…' : 'Save check-in'}
            </button>
          </div>

          {submit.isError && (
            <p className="mt-2 text-center text-xs text-red-500">
              {(submit.error as Error)?.message ?? 'Something went wrong'}
            </p>
          )}
        </>
      )}
    </article>
  )
}

export default MoodCheckIn
