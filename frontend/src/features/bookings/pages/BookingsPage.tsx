import DashboardNav from '../../dashboard/components/DashboardNav'
import { SidebarContext, useSidebarState, useSidebar } from '../../../shared/hooks/useSidebar'
import { Link } from 'react-router-dom'
import { useBookings, useCancelBooking } from '../hooks/useBookings'
import { useCounselors } from '../../counselors/hooks/useCounselors'
import { type Booking } from '../api/bookings.api'

function formatScheduledAt(iso: string) {
  return new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
}

const statusStyles: Record<Booking['status'], string> = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-red-50 text-red-700',
  cancelled: 'bg-stone-100 text-stone-500',
}

function BookingCard({
  booking,
  counselorName,
  onCancel,
}: {
  booking: Booking
  counselorName: string
  onCancel: (bookingId: string) => void
}) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-ink">{counselorName}</p>
          <p className="mt-1 text-sm text-ink-muted">{formatScheduledAt(booking.scheduledAt)}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize ${statusStyles[booking.status]}`}>
          {booking.status}
        </span>
      </div>

      {(booking.status === 'pending' || booking.status === 'confirmed') && (
        <button
          type="button"
          onClick={() => onCancel(booking.id)}
          className="mt-4 text-xs font-bold text-red-500 transition hover:text-red-700"
        >
          Cancel booking
        </button>
      )}
    </div>
  )
}

function BookingsContent() {
  const { collapsed } = useSidebar()
  const { data: bookings = [], isLoading, isError } = useBookings()
  const { data: counselors = [] } = useCounselors()
  const cancelBooking = useCancelBooking()

  const counselorName = (counselorId: string) =>
    counselors.find((c) => c.userId === counselorId)?.fullName ?? 'Counselor'

  return (
    <div
      className="min-h-screen bg-surface transition-all duration-200"
      style={{ paddingLeft: collapsed ? '64px' : '220px' }}
    >
      <div className="mx-auto max-w-3xl px-6 py-10">
        <p className="section-label">Licensed support</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">My Bookings</h1>
        <p className="mt-2 text-base text-ink-muted">Sessions booked with counselors</p>

        {isLoading && (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {!isLoading && (isError || bookings.length === 0) && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-3xl">🗓️</p>
            <p className="font-semibold text-ink">No bookings yet</p>
            <p className="text-sm text-ink-muted">Browse counselors and book a session to get started.</p>
            <Link
              to="/counselors"
              className="mt-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
            >
              Browse counselors
            </Link>
          </div>
        )}

        {!isLoading && bookings.length > 0 && (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                counselorName={counselorName(booking.counselorId)}
                onCancel={(bookingId) => cancelBooking.mutate(bookingId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function BookingsPage() {
  const sidebarState = useSidebarState()

  return (
    <SidebarContext.Provider value={sidebarState}>
      <DashboardNav />
      <BookingsContent />
    </SidebarContext.Provider>
  )
}

export default BookingsPage
