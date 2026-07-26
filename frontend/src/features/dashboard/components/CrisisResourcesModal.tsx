import useAuthStore from '../../auth/store/authStore'
import { useCrisisLine } from '../../wellness/hooks/useWellness'
import useCrisisModal from '../hooks/useCrisisModal'
import { ShieldIcon } from '../../home/components/icons'

function CrisisResourcesModal() {
  const isOpen = useCrisisModal((s) => s.isOpen)
  const close = useCrisisModal((s) => s.close)
  const profile = useAuthStore((s) => s.profile)
  const { data: crisisLine, isLoading, isError } = useCrisisLine(profile?.homeCountry ?? '')

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="w-full max-w-sm rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_32px_80px_-24px_rgba(22,59,48,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-dark text-white">
            <ShieldIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-ink">Crisis resources</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Safe Mind is not a crisis service. If you or someone else is in immediate danger, use
            local emergency services or the crisis line below.
          </p>

          <div className="mt-5 w-full rounded-2xl bg-surface p-5 text-left">
            {isLoading && <p className="text-sm text-ink-muted">Loading crisis line...</p>}
            {isError && (
              <p className="text-sm text-ink-muted">
                We couldn&apos;t find a local crisis line for your profile. Please contact local
                emergency services directly.
              </p>
            )}
            {!isLoading && !isError && crisisLine && (
              <>
                <p className="text-sm font-bold text-ink">{crisisLine.name}</p>
                <a
                  href={`tel:${crisisLine.number}`}
                  className="mt-1 block text-lg font-bold text-primary"
                >
                  {crisisLine.number}
                </a>
                {crisisLine.url && (
                  <a
                    href={crisisLine.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-xs font-semibold text-primary underline"
                  >
                    More resources
                  </a>
                )}
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={close}
          className="mt-6 w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default CrisisResourcesModal
