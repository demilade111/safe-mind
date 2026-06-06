import { useNavigate } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { ShieldIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function DashboardNav() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const profile = useAuthStore((state) => state.profile)
  const clearAuth = useAuthStore((state) => state.clearAuth)

  const displayName = profile?.displayName || user?.email?.split('@')[0] || 'Member'
  const initials = profile?.displayName ? getInitials(profile.displayName) : displayName.slice(0, 2).toUpperCase()

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/90 backdrop-blur-xl">
      <div className="section-shell flex h-[4.5rem] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <LogoMark className="h-9 w-9" />
          <div>
            <span className="font-display text-xl font-bold leading-none text-primary-dark">Safe Mind</span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
              Dashboard
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Dashboard navigation">
          <span className="text-sm font-bold text-primary">Home</span>
          <button type="button" className="nav-link">
            Chats
          </button>
          <button type="button" className="nav-link">
            Profile
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:bg-red-100 sm:inline-flex"
          >
            <ShieldIcon className="h-4 w-4" />
            Crisis support
          </button>

          <div className="hidden items-center gap-3 rounded-full border border-primary/10 bg-surface pl-1 pr-3 py-1 sm:flex">
            <div className="avatar bg-primary">{initials}</div>
            <span className="max-w-[8rem] truncate text-sm font-semibold text-ink">{displayName}</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full px-3 py-2 text-sm font-bold text-ink-muted transition hover:text-primary"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}

export default DashboardNav
