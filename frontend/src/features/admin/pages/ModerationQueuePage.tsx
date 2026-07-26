import { Link } from 'react-router-dom'
import DashboardNav from '../../dashboard/components/DashboardNav'
import { SidebarContext, useSidebarState, useSidebar } from '../../../shared/hooks/useSidebar'
import { ArrowIcon } from '../../home/components/icons'
import { useModerationFlags, useResolveModerationFlag } from '../hooks/useAdmin'
import { type ModerationFlag } from '../api/admin.api'

const categoryStyles: Record<ModerationFlag['category'], string> = {
  safe: 'bg-emerald-50 text-emerald-700',
  spam: 'bg-stone-100 text-stone-600',
  harassment: 'bg-amber-50 text-amber-700',
  self_harm: 'bg-red-50 text-red-700',
}

function FlagCard({ flag, onResolve }: { flag: ModerationFlag; onResolve: (flagId: string) => void }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${categoryStyles[flag.category]}`}>
              {flag.category.replace('_', ' ')}
            </span>
            <span className="text-xs font-semibold text-ink-muted">
              {flag.contentType} · {Math.round(Number(flag.confidence) * 100)}% confidence · {flag.source}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink">{flag.excerpt}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onResolve(flag.id)}
        className="mt-4 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark"
      >
        Mark resolved
      </button>
    </div>
  )
}

function ModerationQueueContent() {
  const { collapsed } = useSidebar()
  const { data: flags = [], isLoading, isError } = useModerationFlags()
  const resolveFlag = useResolveModerationFlag()

  return (
    <div
      className="min-h-screen bg-surface transition-all duration-200"
      style={{ paddingLeft: collapsed ? '64px' : '220px' }}
    >
      <div className="mx-auto max-w-3xl px-6 py-10">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition hover:text-primary"
        >
          <ArrowIcon className="h-4 w-4 rotate-180" />
          Admin dashboard
        </Link>

        <p className="section-label mt-4">Community safety</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Moderation Queue</h1>
        <p className="mt-2 text-base text-ink-muted">Content flagged by AI moderation, pending review</p>

        {isLoading && (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {!isLoading && (isError || flags.length === 0) && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <p className="text-3xl">✅</p>
            <p className="font-semibold text-ink">Nothing pending review</p>
          </div>
        )}

        {!isLoading && flags.length > 0 && (
          <div className="mt-8 space-y-4">
            {flags.map((flag) => (
              <FlagCard key={flag.id} flag={flag} onResolve={(flagId) => resolveFlag.mutate(flagId)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ModerationQueuePage() {
  const sidebarState = useSidebarState()

  return (
    <SidebarContext.Provider value={sidebarState}>
      <DashboardNav />
      <ModerationQueueContent />
    </SidebarContext.Provider>
  )
}

export default ModerationQueuePage
