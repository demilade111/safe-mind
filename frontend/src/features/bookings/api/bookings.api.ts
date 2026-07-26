import api from '../../../shared/lib/axios'

export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled'

export type Booking = {
  id: string
  studentId: string
  counselorId: string
  status: BookingStatus
  scheduledAt: string
  createdAt: string
  updatedAt: string
}

export async function createBooking(counselorId: string, scheduledAt: string): Promise<Booking> {
  const res = await api.post<Booking>(`/api/bookings/${counselorId}`, { scheduledAt })
  return res.data
}

export async function getBookings(): Promise<Booking[]> {
  const res = await api.get<Booking[]>('/api/bookings')
  return res.data
}

export async function updateBookingStatus(bookingId: string, status: BookingStatus): Promise<Booking> {
  const res = await api.patch<Booking>(`/api/bookings/${bookingId}`, { status })
  return res.data
}

export async function cancelBooking(bookingId: string): Promise<void> {
  await api.delete(`/api/bookings/${bookingId}`)
}
