import type { ReactNode } from 'react'

function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="section-label">{eyebrow}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export default PageHeader
