import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createBooking,
  getBookings,
  updateBookingStatus,
  cancelBooking,
  type BookingStatus,
} from '../api/bookings.api'

export const BOOKINGS_KEY = ['bookings']

export function useBookings() {
  return useQuery({
    queryKey: BOOKINGS_KEY,
    queryFn: getBookings,
    staleTime: 1000 * 60,
  })
}

export function useCreateBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ counselorId, scheduledAt }: { counselorId: string; scheduledAt: string }) =>
      createBooking(counselorId, scheduledAt),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKINGS_KEY })
    },
  })
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ bookingId, status }: { bookingId: string; status: BookingStatus }) =>
      updateBookingStatus(bookingId, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKINGS_KEY })
    },
  })
}

export function useCancelBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: cancelBooking,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BOOKINGS_KEY })
    },
  })
}
