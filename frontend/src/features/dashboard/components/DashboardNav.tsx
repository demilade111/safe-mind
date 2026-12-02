import { useState, type ComponentType } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { ChatIcon, StudentIcon, ShieldIcon, MoodIcon } from '../../home/components/icons'
import useAuthStore, { type User } from '../../auth/store/authStore'
import { useSidebar } from '../../../shared/hooks/useSidebar'
import { useUnreadCount } from '../../notifications/hooks/useNotifications'
import useCrisisModal from '../hooks/useCrisisModal'

function getInitials(name: string) {
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()
}

function HomeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 12L12 3l9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ProfileIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function MatchesIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CommunityIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CounselorIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 3v4a4 4 0 0 0 8 0V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 3v5a7 7 0 0 0 14 0V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function CalendarIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function AdminIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}
      viewBox="0 0 24 24" fill="none" aria-hidden="true"
    >
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BellIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MoreIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="5" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="19" cy="12" r="1.5" fill="currentColor" />
    </svg>
  )
}

type Role = User['role']

type NavItem = {
  label: string
  href: string
  Icon: ComponentType<{ className?: string }>
  roles: Role[]
  badge?: boolean
}

const ALL: Role[] = ['student', 'peer_mentor', 'counselor', 'admin']

const navItems: NavItem[] = [
  { label: 'Home', href: '/dashboard', Icon: HomeIcon, roles: ALL },
  { label: 'Admin', href: '/admin', Icon: AdminIcon, roles: ['admin'] },
  { label: 'Mentors', href: '/mentors', Icon: StudentIcon, roles: ['student'] },
  { label: 'Messages', href: '/chat', Icon: ChatIcon, roles: ['student', 'peer_mentor'] },
  { label: 'Wellness', href: '/wellness', Icon: MoodIcon, roles: ['student'] },
  { label: 'My Matches', href: '/matches', Icon: MatchesIcon, roles: ['student'] },
  { label: 'Community', href: '/community', Icon: CommunityIcon, roles: ['student', 'peer_mentor', 'counselor'] },
  { label: 'Counselors', href: '/counselors', Icon: CounselorIcon, roles: ['student'] },
  { label: 'Bookings', href: '/bookings', Icon: CalendarIcon, roles: ['student', 'counselor'] },
  { label: 'Notifications', href: '/notifications', Icon: BellIcon, roles: ALL, badge: true },
  { label: 'Settings', href: '/settings', Icon: ProfileIcon, roles: ALL },
]

const MOBILE_TABS = 4

function isActive(pathname: string, href: string) {
  return href === '/dashboard' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
}

function Badge({ count, className = '' }: { count: number; className?: string }) {
  if (count <= 0) return null
  return (
    <span className={`flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white ${className}`}>
      {count > 9 ? '9+' : count}
    </span>
  )
}

function DashboardNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { collapsed, toggle } = useSidebar()
  const user = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const openCrisisModal = useCrisisModal((s) => s.open)
  const { data: unread = 0 } = useUnreadCount()
  const [moreOpenAt, setMoreOpenAt] = useState<string | null>(null)
  const moreOpen = moreOpenAt === location.pathname
  const setMoreOpen = (open: boolean) => setMoreOpenAt(open ? location.pathname : null)

  const displayName = profile?.displayName || profile?.fullName || user?.email?.split('@')[0] || 'Member'
  const roleLabel =
    user?.role === 'peer_mentor' ? 'Peer mentor'
      : user?.role === 'counselor' ? 'Counselor'
        : user?.role === 'admin' ? 'Admin'
          : 'Student'

  const items = navItems.filter((item) => item.roles.includes(user?.role ?? 'student'))
  const tabs = items.filter((item) => item.href !== '/notifications').slice(0, MOBILE_TABS)
  const overflow = items.filter((item) => !tabs.includes(item) && item.href !== '/notifications')
  const overflowActive = overflow.some((item) => isActive(location.pathname, item.href))

  const handleLogout = () => { clearAuth(); navigate('/login') }

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-primary/10 bg-white/95 px-4 backdrop-blur-xl lg:hidden">
        <Link to="/dashboard" className="flex items-center gap-2">
          <LogoMark className="h-7 w-7" />
          <span className="font-display text-base font-bold text-primary-dark">Safe Mind</span>
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openCrisisModal}
            className="flex h-9 items-center gap-1.5 rounded-full bg-red-50 px-3 text-xs font-bold text-red-600 transition active:scale-95"
          >
            <ShieldIcon className="h-3.5 w-3.5" />
            Get help
          </button>
          <Link
            to="/notifications"
            aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition hover:bg-surface hover:text-primary"
          >
            <BellIcon className="h-5 w-5" />
            <Badge count={unread} className="absolute -right-0.5 -top-0.5" />
          </Link>
        </div>
      </header>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-around px-2">
          {tabs.map(({ label, href, Icon }) => {
            const active = isActive(location.pathname, href)
            return (
              <li key={href} className="flex-1">
                <Link
                  to={href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold transition ${
                    active ? 'text-primary' : 'text-ink-muted'
                  }`}
                >
                  <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? 'bg-primary-light' : ''}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  {label}
                </Link>
              </li>
            )
          })}
          <li className="flex-1">
            <button
              type="button"
              onClick={() => setMoreOpen(true)}
              aria-haspopup="dialog"
              className={`flex w-full flex-col items-center gap-1 py-2.5 text-[10px] font-bold transition ${
                overflowActive ? 'text-primary' : 'text-ink-muted'
              }`}
            >
              <span className={`flex h-7 w-12 items-center justify-center rounded-full ${overflowActive ? 'bg-primary-light' : ''}`}>
                <MoreIcon className="h-5 w-5" />
              </span>
              More
            </button>
          </li>
        </ul>
      </nav>

      {moreOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="More navigation">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/40" onClick={() => setMoreOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-stone-200" />
            <div className="mb-3 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {getInitials(displayName)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-ink">{displayName}</p>
                <p className="text-xs text-ink-muted">{roleLabel}</p>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-2">
              {overflow.map(({ label, href, Icon }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-xs font-bold transition ${
                      isActive(location.pathname, href)
                        ? 'border-primary/30 bg-primary-light text-primary'
                        : 'border-primary/10 text-ink hover:bg-surface'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setMoreOpen(false); openCrisisModal() }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-red-50 py-3 text-sm font-bold text-red-600"
              >
                <ShieldIcon className="h-4 w-4" />
                Crisis support
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-2xl border border-stone-200 py-3 text-sm font-bold text-ink-muted"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-primary/10 bg-white transition-all duration-200 lg:flex ${
          collapsed ? 'w-16' : 'w-[220px]'
        }`}
      >
        <div className={`flex h-16 shrink-0 items-center border-b border-primary/10 ${collapsed ? 'justify-center px-0' : 'justify-between px-4'}`}>
          {!collapsed && (
            <Link to="/dashboard" className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8 shrink-0" />
              <div>
                <p className="font-display text-base font-bold leading-none text-primary-dark">Safe Mind</p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-ink-muted">{roleLabel}</p>
              </div>
            </Link>
          )}
          <button
            type="button"
            onClick={toggle}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface hover:text-primary"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronIcon collapsed={collapsed} />
          </button>
        </div>

        <nav aria-label="Sidebar" className="flex-1 overflow-y-auto py-4">
          <ul className={`space-y-0.5 ${collapsed ? 'px-2' : 'px-3'}`}>
            {items.map(({ label, href, Icon, badge }) => {
              const active = isActive(location.pathname, href)
              const count = badge ? unread : 0
              return (
                <li key={href}>
                  <Link
                    to={href}
                    title={collapsed ? label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={`relative flex items-center rounded-xl transition ${
                      collapsed ? 'justify-center px-0 py-3' : 'gap-3 px-3 py-2.5'
                    } ${active ? 'bg-primary-light text-primary' : 'text-ink-muted hover:bg-surface hover:text-ink'}`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="text-sm font-semibold">{label}</span>}
                    {!collapsed && count > 0 && <Badge count={count} className="ml-auto" />}
                    {collapsed && count > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />}
                    {!collapsed && active && count === 0 && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className={`mt-4 border-t border-primary/10 pt-4 ${collapsed ? 'px-2' : 'px-3'}`}>
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-ink-muted">Support</p>
            )}
            <button
              type="button"
              onClick={openCrisisModal}
              title={collapsed ? 'Crisis support' : undefined}
              className={`flex w-full items-center rounded-xl text-red-600 transition hover:bg-red-50 ${
                collapsed ? 'justify-center px-0 py-3' : 'gap-3 px-3 py-2.5'
              }`}
            >
              <ShieldIcon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="text-sm font-semibold">Crisis support</span>}
            </button>
          </div>
        </nav>

        <div className="shrink-0 border-t border-primary/10 p-3">
          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <Link to="/settings" title="Settings" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {getInitials(displayName)}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Log out"
                className="text-[10px] font-bold text-ink-muted transition hover:text-red-500"
              >
                Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5">
              <Link to="/settings" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {getInitials(displayName)}
              </Link>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-ink">{displayName}</p>
                <p className="text-[10px] text-ink-muted">{roleLabel}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="shrink-0 text-[10px] font-bold text-ink-muted transition hover:text-red-500"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

export default DashboardNav
