import { Spinner } from '@/shared/ui/States'

function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface" role="status" aria-live="polite">
      <Spinner label="Opening your space…" />
    </div>
  )
}

export default FullPageLoader
