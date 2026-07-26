import { Link } from 'react-router-dom'
import DashboardNav from '../../dashboard/components/DashboardNav'
import { SidebarContext, useSidebarState, useSidebar } from '../../../shared/hooks/useSidebar'
import { useWellnessTrends, useActivitySummary } from '../hooks/useAdmin'

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' })
}

function WellnessTrendChart() {
  const { data: trends = [], isLoading, isError } = useWellnessTrends()

  if (isLoading) {
    return <div className="mt-6 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  }

  if (isError) {
    return <p className="mt-4 text-sm text-ink-muted">Could not load wellness trends.</p>
  }

  if (trends.length === 0) {
    return <p className="mt-4 text-sm text-ink-muted">No check-ins recorded yet.</p>
  }

  return (
    <div className="mt-6 flex h-40 items-end gap-2">
      {trends.map((trend) => (
        <div key={trend.day} className="flex flex-1 flex-col items-center gap-2">
          <div
            className="w-full rounded-t-lg bg-primary transition-all"
            style={{ height: `${(trend.averageMood / 5) * 100}%` }}
            title={`${trend.averageMood} avg mood, ${trend.checkinCount} check-ins`}
          />
          <span className="text-[10px] font-semibold text-ink-muted">{formatDay(trend.day)}</span>
        </div>
      ))}
    </div>
  )
}

function ActivitySummary() {
  const { data: summary = [], isLoading, isError } = useActivitySummary()

  if (isLoading) {
    return <div className="mt-6 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  }

  if (isError) {
    return <p className="mt-4 text-sm text-ink-muted">Could not load platform activity.</p>
  }

  if (summary.length === 0) {
    return <p className="mt-4 text-sm text-ink-muted">No platform activity recorded yet.</p>
  }

  const totals = summary.reduce<Record<string, number>>((acc, row) => {
    acc[row.eventType] = (acc[row.eventType] ?? 0) + row.count
    return acc
  }, {})

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {Object.entries(totals).map(([eventType, count]) => (
        <div key={eventType} className="rounded-2xl bg-surface p-4">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">{eventType}</p>
          <p className="mt-1 text-2xl font-bold text-ink">{count}</p>
        </div>
      ))}
    </div>
  )
}

function AdminDashboardContent() {
  const { collapsed } = useSidebar()

  return (
    <div
      className="min-h-screen bg-surface transition-all duration-200"
      style={{ paddingLeft: collapsed ? '64px' : '220px' }}
    >
      <div className="mx-auto max-w-4xl px-6 py-10">
        <p className="section-label">University admin</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Admin Dashboard</h1>
        <p className="mt-2 text-base text-ink-muted">Anonymized wellness trends and platform activity</p>

        <div className="mt-8 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">Wellness trends (last 30 days)</h2>
          <p className="mt-1 text-sm text-ink-muted">Average daily mood score, aggregated across all students</p>
          <WellnessTrendChart />
        </div>

        <div className="mt-6 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-ink">Platform activity</h2>
          <p className="mt-1 text-sm text-ink-muted">Events streamed from the Kafka analytics pipeline</p>
          <ActivitySummary />
        </div>

        <Link
          to="/admin/moderation"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
        >
          Review moderation queue
        </Link>
      </div>
    </div>
  )
}

function AdminDashboardPage() {
  const sidebarState = useSidebarState()

  return (
    <SidebarContext.Provider value={sidebarState}>
      <DashboardNav />
      <AdminDashboardContent />
    </SidebarContext.Provider>
  )
}

export default AdminDashboardPage
