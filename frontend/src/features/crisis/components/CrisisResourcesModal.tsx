import { useEffect, useMemo, useRef } from 'react'
import { useAuthStore } from '@/features/auth'
import { ShieldIcon, CloseIcon } from '@/shared/ui/icons'
import useCrisisModal from '../hooks/useCrisisModal'
import { detectCurrentCountry } from '../lib/location'
import CrisisLineCard from './CrisisLineCard'

const DEFAULT_COUNTRY = 'International'

function CrisisResourcesModal() {
  const isOpen = useCrisisModal((s) => s.isOpen)
  const close = useCrisisModal((s) => s.close)
  const homeCountry = useAuthStore((s) => s.profile?.homeCountry ?? '')
  const currentCountry = useMemo(() => detectCurrentCountry(), [])
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  if (!isOpen) return null

  const here = currentCountry || homeCountry || DEFAULT_COUNTRY
  const showHome = Boolean(homeCountry) && homeCountry.toLowerCase() !== here.toLowerCase()

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/45 backdrop-blur-sm sm:items-center sm:px-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="crisis-title"
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-[0_32px_80px_-24px_rgba(22,59,48,0.45)] sm:max-w-md sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 id="crisis-title" className="text-xl font-bold text-ink">You are not alone</h2>
              <p className="text-xs text-ink-muted">Free, confidential lines you can call now</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="rounded-full p-2 text-ink-muted hover:bg-surface"
            aria-label="Close crisis resources"
          >
            <CloseIcon />
          </button>
        </div>

        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">
          If you or someone else is in immediate danger, call your local emergency number (for
          example 911, 999 or 112) right now.
        </p>

        <div className="mt-4 space-y-3">
          <CrisisLineCard country={here} label={currentCountry ? 'Where you are now' : 'Your country'} emphasis />
          {showHome && <CrisisLineCard country={homeCountry} label="Back home" />}
        </div>

        <p className="mt-4 text-xs leading-5 text-ink-muted">
          Safe Mind is peer support, not a crisis service. Your location is estimated from your
          device’s time zone and never leaves your browser.
        </p>
      </div>
    </div>
  )
}

export default CrisisResourcesModal
