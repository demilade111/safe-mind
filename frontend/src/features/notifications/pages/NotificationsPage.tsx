import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../../../shared/components/AppShell'
import PageHeader from '../../../shared/components/PageHeader'
import { EmptyState, ErrorState, Spinner } from '../../../shared/components/States'
import { useMarkAllRead, useMarkRead, useNotifications } from '../hooks/useNotifications'
import type { AppNotification, NotificationType } from '../api/notifications.api'

const TYPE_STYLE: Record<NotificationType, { icon: string; tint: string }> = {
  match: { icon: '🤝', tint: 'bg-primary-light' },
  message: { icon: '💬', tint: 'bg-sky-50' },
  booking: { icon: '📅', tint: 'bg-accent-light' },
  crisis: { icon: '🛟', tint: 'bg-red-50' },
  system: { icon: '✨', tint: 'bg-surface-warm' },
}

function relativeTime(iso: string): string {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days}d ago`
  return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' })
}

function groupLabel(iso: string): string {
  const date = new Date(iso)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((today.getTime() - new Date(date).setHours(0, 0, 0, 0)) / 86400000)
  if (diffDays <= 0) return 'Today'
  if (diffDays < 7) return 'This week'
  return 'Earlier'
}

function destinationFor(notification: AppNotification): string | null {
  if (notification.type === 'message' && notification.referenceId) return `/chat/${notification.referenceId}`
  if (notification.type === 'match') return '/matches'
  if (notification.type === 'booking') return '/bookings'
  return null
}

function NotificationRow({ notification, onOpen }: { notification: AppNotification; onOpen: () => void }) {
  const style = TYPE_STYLE[notification.type] ?? TYPE_STYLE.system

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className={`flex w-full items-start gap-4 rounded-2xl px-4 py-3.5 text-left transition hover:bg-white ${
          notification.read ? '' : 'bg-white shadow-sm'
        }`}
      >
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg ${style.tint}`} aria-hidden="true">
          {style.icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block text-sm ${notification.read ? 'font-semibold text-ink-muted' : 'font-bold text-ink'}`}>
            {notification.title}
          </span>
          <span className="mt-0.5 block text-sm text-ink-muted">{notification.body}</span>
          <span className="mt-1 block text-xs text-ink-muted/80">{relativeTime(notification.createdAt)}</span>
        </span>
        {!notification.read && (
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" aria-label="Unread" />
        )}
      </button>
    </li>
  )
}

function NotificationsPage() {
  const navigate = useNavigate()
  const { data = [], isLoading, isError } = useNotifications()
  const markRead = useMarkRead()
  const markAllRead = useMarkAllRead()
  const [unreadOnly, setUnreadOnly] = useState(false)

  const unreadCount = data.filter((n) => !n.read).length
  const visible = unreadOnly ? data.filter((n) => !n.read) : data

  const groups = useMemo(() => {
    const order = ['Today', 'This week', 'Earlier']
    const map = new Map<string, AppNotification[]>()
    for (const item of visible) {
      const label = groupLabel(item.createdAt)
      map.set(label, [...(map.get(label) ?? []), item])
    }
    return order.filter((label) => map.has(label)).map((label) => ({ label, items: map.get(label)! }))
  }, [visible])

  function open(notification: AppNotification) {
    if (!notification.read) markRead.mutate(notification.id)
    const to = destinationFor(notification)
    if (to) navigate(to)
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl px-5 py-8 sm:px-8 sm:py-10">
        <PageHeader
          eyebrow="Inbox"
          title="Notifications"
          description="Match updates and new messages from your mentor or mentee."
          action={
            <button
              type="button"
              onClick={() => markAllRead.mutate()}
              disabled={unreadCount === 0 || markAllRead.isPending}
              className="text-sm font-bold text-primary transition hover:text-primary-dark disabled:cursor-not-allowed disabled:text-ink-muted/50"
            >
              Mark all as read
            </button>
          }
        />

        <div className="mt-6 inline-flex rounded-full border border-primary/10 bg-white p-1">
          {[
            { label: 'All', value: false },
            { label: `Unread${unreadCount ? ` (${unreadCount})` : ''}`, value: true },
          ].map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setUnreadOnly(tab.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                unreadOnly === tab.value ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {isLoading && <Spinner />}
          {isError && <ErrorState message="Could not load notifications. Please try again." />}
          {!isLoading && !isError && visible.length === 0 && (
            <EmptyState
              icon="🔔"
              title={unreadOnly ? 'You are all caught up' : 'No notifications yet'}
              description="When a mentor accepts your request or sends you a message, it will show up here."
            />
          )}
          {groups.map((group) => (
            <section key={group.label} className="mb-6">
              <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-widest text-ink-muted">{group.label}</h2>
              <ul className="space-y-1">
                {group.items.map((notification) => (
                  <NotificationRow key={notification.id} notification={notification} onOpen={() => open(notification)} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export default NotificationsPage
