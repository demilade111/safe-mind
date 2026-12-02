import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MoodIcon } from '../../home/components/icons'
import { useSubmitCheckin, useCheckinHistory } from '../../wellness/hooks/useWellness'
import { MOODS, hasCheckedInToday, moodFor } from '../../wellness/utils/mood'
import { apiErrorMessage } from '../../../shared/lib/axios'

function MoodCheckIn({ compact = false }: { compact?: boolean }) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [note, setNote] = useState('')

  const { data: history = [] } = useCheckinHistory()
  const submit = useSubmitCheckin()

  const todayCheckin = hasCheckedInToday(history)
  const todayMood = moodFor(todayCheckin?.moodScore)
  const selected = moodFor(selectedMood)

  const handleSave = () => {
    if (!selectedMood) return
    submit.mutate({ moodScore: selectedMood, note: note.trim() || undefined })
  }

  return (
    <article className={`feature-card flex flex-col bg-accent-light/70 ${compact ? '' : 'h-full'}`}>
      {!compact && (
        <div className="feature-icon bg-white text-primary">
          <MoodIcon className="h-6 w-6" />
        </div>
      )}
      <h2 className={`${compact ? '' : 'mt-5'} text-xl text-ink sm:text-2xl`}>How are you feeling today?</h2>
      <p className="mt-2 text-sm leading-6 text-ink-muted">
        A 30-second check-in helps you notice patterns before they get heavy.
      </p>

      {todayCheckin ? (
        <div className="mt-5 flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-primary/15 bg-white/70 py-6 text-center">
          <p className="text-4xl" aria-hidden="true">{todayMood?.emoji}</p>
          <p className="font-bold text-ink">You checked in today</p>
          <p className="text-sm text-ink-muted">Feeling {todayMood?.label.toLowerCase()}. See you tomorrow.</p>
          {!compact && (
            <Link to="/wellness" className="mt-2 text-xs font-bold text-primary hover:text-primary-dark">
              See your mood insights →
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Mood">
            {MOODS.map((mood) => {
              const isSelected = selectedMood === mood.value
              return (
                <button
                  key={mood.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={mood.label}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`flex min-h-[4.5rem] flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center transition ${
                    isSelected
                      ? 'scale-[1.04] border-primary bg-white ring-2 ring-primary/20'
                      : 'border-white/80 bg-white/70 hover:border-accent/40 hover:bg-white'
                  }`}
                >
                  <span className="text-2xl leading-none" aria-hidden="true">{mood.emoji}</span>
                  <span className={`text-[10px] font-bold leading-tight ${isSelected ? 'text-primary-dark' : 'text-ink-muted'}`}>
                    {mood.label}
                  </span>
                </button>
              )
            })}
          </div>

          {selected && (
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 500))}
              rows={2}
              placeholder="Anything on your mind? (optional, only you can see this)"
              className="mt-3 w-full resize-none rounded-xl border border-accent/20 bg-white/80 px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-muted/70 focus:border-primary/40"
            />
          )}

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-accent/20 bg-white/70 px-4 py-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Today</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {selected ? `${selected.emoji} ${selected.label}` : 'Not checked in yet'}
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
            <p className="mt-2 text-center text-xs text-red-600">{apiErrorMessage(submit.error)}</p>
          )}
        </>
      )}
    </article>
  )
}

export default MoodCheckIn
