import api from '../../../shared/lib/axios'

export type NotificationType = 'match' | 'message' | 'booking' | 'crisis' | 'system'

export type AppNotification = {
  id: string
  userId: string
  type: NotificationType
  title: string
  body: string
  referenceId: string | null
  read: boolean
  createdAt: string
}

export async function getNotifications(): Promise<AppNotification[]> {
  const res = await api.get<AppNotification[]>('/api/notifications/')
  return Array.isArray(res.data) ? res.data : []
}

export async function getUnreadCount(): Promise<number> {
  const res = await api.get<{ count: number }>('/api/notifications/unread')
  return res.data.count ?? 0
}

export async function markNotificationRead(id: string): Promise<void> {
  await api.patch(`/api/notifications/${id}/read`)
}

export async function markAllNotificationsRead(): Promise<void> {
  await api.patch('/api/notifications/read-all')
}
