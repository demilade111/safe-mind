import type { ReactNode } from 'react'
import DashboardNav from '../../features/dashboard/components/DashboardNav'
import { useSidebar } from '../hooks/useSidebar'

function AppShell({ children, fullHeight = false }: { children: ReactNode; fullHeight?: boolean }) {
  const collapsed = useSidebar((s) => s.collapsed)

  return (
    <div className="min-h-screen bg-surface">
      <DashboardNav />
      <div
        className={`${fullHeight ? '' : 'pb-24 lg:pb-0'} transition-[padding] duration-200 ${
          collapsed ? 'lg:pl-16' : 'lg:pl-[220px]'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export default AppShell
