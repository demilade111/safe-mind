import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
} from '../api/notifications.api'
import useAuthStore from '../../auth/store/authStore'

export const NOTIFICATIONS_KEY = ['notifications']
export const UNREAD_KEY = ['notifications', 'unread']

export function useNotifications() {
  return useQuery({
    queryKey: NOTIFICATIONS_KEY,
    queryFn: getNotifications,
    staleTime: 1000 * 30,
  })
}

export function useUnreadCount() {
  const signedIn = useAuthStore((s) => !!s.user)
  return useQuery({
    queryKey: UNREAD_KEY,
    queryFn: getUnreadCount,
    enabled: signedIn,
    refetchInterval: 1000 * 60,
    staleTime: 1000 * 30,
  })
}

function useInvalidateNotifications() {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: NOTIFICATIONS_KEY })
}

export function useMarkRead() {
  const invalidate = useInvalidateNotifications()
  return useMutation({ mutationFn: markNotificationRead, onSuccess: invalidate })
}

export function useMarkAllRead() {
  const invalidate = useInvalidateNotifications()
  return useMutation({ mutationFn: markAllNotificationsRead, onSuccess: invalidate })
}
