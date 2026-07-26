import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { ChatIcon, StudentIcon, ShieldIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'
import { useSidebar } from '../../../shared/hooks/useSidebar'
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

const navItems = [
  { label: 'Home', href: '/dashboard', Icon: HomeIcon },
  { label: 'Mentors', href: '/mentors', Icon: StudentIcon },
  { label: 'My Matches', href: '/matches', Icon: MatchesIcon },
  { label: 'Community', href: '/community', Icon: CommunityIcon },
  { label: 'Messages', href: '/chat', Icon: ChatIcon },
  { label: 'Counselors', href: '/counselors', Icon: CounselorIcon },
  { label: 'Bookings', href: '/bookings', Icon: CalendarIcon },
  { label: 'Profile', href: '/profile-setup', Icon: ProfileIcon },
]

function DashboardNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { collapsed, toggle } = useSidebar()
  const user = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const openCrisisModal = useCrisisModal((s) => s.open)

  const displayName = profile?.fullName || user?.email?.split('@')[0] || 'Member'
  const role = user?.role === 'peer_mentor' ? 'Peer mentor' : user?.role === 'counselor' ? 'Counselor' : 'Student'

  const handleLogout = () => { clearAuth(); navigate('/login') }

  return (
    <>
      {/* ── Mobile top bar ── */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-primary/10 bg-white/95 px-4 backdrop-blur-xl lg:hidden">
        <Link to="/dashboard" className="flex items-center gap-2">
          <LogoMark className="h-7 w-7" />
          <span className="font-display text-base font-bold text-primary-dark">Safe Mind</span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            {getInitials(displayName)}
          </div>
          <button type="button" onClick={handleLogout} className="text-xs font-bold text-ink-muted">
            Out
          </button>
        </div>
      </header>

      {/* ── Desktop sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-primary/10 bg-white transition-all duration-200 lg:flex ${
          collapsed ? 'w-[64px]' : 'w-[220px]'
        }`}
      >
        {/* Header + toggle */}
        <div className={`flex h-16 shrink-0 items-center border-b border-primary/10 ${collapsed ? 'justify-center px-0' : 'justify-between px-4'}`}>
          {!collapsed && (
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8 shrink-0" />
              <div>
                <p className="font-display text-base font-bold leading-none text-primary-dark">Safe Mind</p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-ink-muted">Dashboard</p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={toggle}
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface hover:text-primary ${collapsed ? '' : ''}`}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronIcon collapsed={collapsed} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className={`space-y-0.5 ${collapsed ? 'px-2' : 'px-3'}`}>
            {(user?.role === 'admin'
              ? [...navItems, { label: 'Admin', href: '/admin', Icon: AdminIcon }]
              : navItems
            ).map(({ label, href, Icon }) => {
              const active = href === '/chat' || href === '/admin'
                ? location.pathname.startsWith(href)
                : location.pathname === href
              return (
                <li key={label}>
                  <Link
                    to={href}
                    title={collapsed ? label : undefined}
                    className={`flex items-center rounded-xl transition ${
                      collapsed ? 'justify-center px-0 py-3' : 'gap-3 px-3 py-2.5'
                    } ${
                      active
                        ? 'bg-primary-light text-primary'
                        : 'text-ink-muted hover:bg-surface hover:text-ink'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="text-sm font-semibold">{label}</span>}
                    {!collapsed && active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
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

        {/* User footer */}
        <div className={`shrink-0 border-t border-primary/10 p-3`}>
          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {getInitials(displayName)}
              </div>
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
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {getInitials(displayName)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-ink">{displayName}</p>
                <p className="text-[10px] text-ink-muted">{role}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="shrink-0 text-[10px] font-bold text-ink-muted transition hover:text-red-500"
              >
                Out
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

export default DashboardNav
