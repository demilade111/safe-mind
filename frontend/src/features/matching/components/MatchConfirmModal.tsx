import { type MentorProfile } from '../data/mockMentors'
import { MentorAvatar } from './MatchingUi'

type Props = {
  mentor: MentorProfile
  onConfirm: () => void
  onCancel: () => void
}

function MatchConfirmModal({ mentor, onConfirm, onCancel }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_32px_80px_-24px_rgba(22,59,48,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center">
          <MentorAvatar name={mentor.fullName} size="xl" />
          <h2 className="mt-4 text-xl font-bold text-ink">Match with {mentor.firstName}?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            You&apos;re about to connect with{' '}
            <span className="font-semibold text-ink">{mentor.fullName}</span>{' '}
            {mentor.flag} as your peer mentor. They&apos;ll be notified and can accept or decline.
          </p>

          <div className="mt-4 flex w-full flex-wrap justify-center gap-1.5 text-xs">
            <span className="rounded-full bg-primary-light px-3 py-1 font-semibold text-primary">
              {mentor.universityShort}
            </span>
            <span className="rounded-full bg-primary-light px-3 py-1 font-semibold text-primary">
              {mentor.programType}
            </span>
            {mentor.languages.slice(0, 2).map((l) => (
              <span key={l} className="rounded-full bg-surface px-3 py-1 font-semibold text-ink-muted">
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-stone-200 py-2.5 text-sm font-bold text-ink-muted transition hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
          >
            Yes, match me
          </button>
        </div>
      </div>
    </div>
  )
}

export default MatchConfirmModal
