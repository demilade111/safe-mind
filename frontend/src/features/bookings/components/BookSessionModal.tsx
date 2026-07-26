import { useState } from 'react'
import { type Counselor } from '../../counselors/api/counselors.api'
import { useCreateBooking } from '../hooks/useBookings'

type Props = {
  counselor: Counselor
  onClose: () => void
}

function BookSessionModal({ counselor, onClose }: Props) {
  const [scheduledAt, setScheduledAt] = useState('')
  const createBooking = useCreateBooking()

  const handleSubmit = () => {
    if (!scheduledAt) return
    createBooking.mutate(
      { counselorId: counselor.userId, scheduledAt: new Date(scheduledAt).toISOString() },
      { onSuccess: onClose }
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_32px_80px_-24px_rgba(22,59,48,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <h2 className="text-xl font-bold text-ink">Book a session</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            With <span className="font-semibold text-ink">{counselor.fullName}</span>
          </p>
        </div>

        <label className="mt-6 block text-xs font-bold uppercase tracking-widest text-ink-muted">
          Date and time
        </label>
        <input
          type="datetime-local"
          value={scheduledAt}
          onChange={(e) => setScheduledAt(e.target.value)}
          className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-ink outline-none focus:border-primary"
        />

        {createBooking.isError && (
          <p className="mt-3 text-xs font-semibold text-red-600">
            Could not book this session. Please try again.
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-stone-200 py-2.5 text-sm font-bold text-ink-muted transition hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!scheduledAt || createBooking.isPending}
            onClick={handleSubmit}
            className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark disabled:opacity-50"
          >
            {createBooking.isPending ? 'Booking...' : 'Book session'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookSessionModal
