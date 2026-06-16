import { useEffect } from 'react'
import { type MentorProfile } from '../data/mockMentors'
import { MentorAvatar, CloseIcon } from './MatchingUi'
import { CheckIcon } from '../../home/components/icons'

function ScoreBadge({ score }: { score: number }) {
  const style =
    score >= 90
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : score >= 75
      ? 'bg-primary-light text-primary border-primary/20'
      : 'bg-stone-50 text-stone-600 border-stone-200'

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold ${style}`}>
      {score}% match
    </span>
  )
}

function PromptCard({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-primary/60">{question}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{answer}</p>
    </div>
  )
}

type Props = {
  mentor: MentorProfile
  onClose: () => void
  onMatch: (mentor: MentorProfile) => void
  onSkip?: (mentor: MentorProfile) => void
}

function MentorProfileModal({ mentor, onClose, onMatch, onSkip }: Props) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface sm:max-w-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-ink-muted shadow-sm backdrop-blur transition hover:bg-white hover:text-ink"
          aria-label="Close"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto">
          <div className="flex flex-col items-center bg-gradient-to-b from-[#d8efe6] to-surface px-6 pb-8 pt-10">
            <MentorAvatar name={mentor.fullName} size="xl" />

            <div className="mt-4 text-center">
              <h2 className="text-2xl font-bold text-ink">{mentor.fullName}</h2>
              <p className="mt-0.5 text-sm text-ink-muted">@{mentor.displayName}</p>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">{mentor.flag}</span>
              <span className="text-base font-semibold text-ink">{mentor.country}</span>
            </div>

            <div className="mt-4">
              <ScoreBadge score={mentor.matchScore} />
            </div>
          </div>

          <div className="flex flex-col gap-6 px-5 pb-28 pt-6">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-muted shadow-sm ring-1 ring-primary/10">
                {mentor.university}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-muted shadow-sm ring-1 ring-primary/10">
                {mentor.programType}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-muted shadow-sm ring-1 ring-primary/10">
                Arrived {mentor.arrivalYear}
              </span>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">Languages</p>
              <div className="flex flex-wrap gap-2">
                {mentor.languages.map((lang) => (
                  <span key={lang} className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {mentor.interests.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">Interests & vibes</p>
                <div className="flex flex-wrap gap-2">
                  {mentor.interests.map((interest) => (
                    <span key={interest} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm ring-1 ring-primary/10">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {mentor.prompts.map((prompt) => (
              <PromptCard key={prompt.question} question={prompt.question} answer={prompt.answer} />
            ))}

            {mentor.bio && (
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted">About</p>
                <p className="text-sm leading-relaxed text-ink-muted">{mentor.bio}</p>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 border-t border-primary/10 bg-white/95 px-5 py-4 backdrop-blur-sm">
          {onSkip && (
            <button
              type="button"
              onClick={() => onSkip(mentor)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition hover:border-stone-300 hover:bg-stone-50"
              aria-label="Skip"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onMatch(mentor)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-bold text-white shadow-[0_8px_24px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
          >
            <CheckIcon className="h-4 w-4" />
            Match with {mentor.firstName}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MentorProfileModal
