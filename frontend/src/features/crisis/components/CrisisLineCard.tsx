import { useCrisisLine } from '@/features/wellness'

interface Props {
  country: string
  label: string
  emphasis?: boolean
}

function CrisisLineCard({ country, label, emphasis = false }: Props) {
  const { data: line, isLoading, isError } = useCrisisLine(country)

  return (
    <div className={`rounded-2xl p-5 text-left ${emphasis ? 'bg-primary-dark text-white' : 'bg-surface text-ink'}`}>
      <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${emphasis ? 'text-accent' : 'text-primary'}`}>
        {label} · {country}
      </p>
      {isLoading && <p className="mt-2 text-sm opacity-70">Finding the right line…</p>}
      {isError && (
        <p className="mt-2 text-sm opacity-80">
          We could not load this line. Call your local emergency number.
        </p>
      )}
      {line && (
        <>
          <p className="mt-2 text-sm font-semibold">{line.name}</p>
          {line.number ? (
            <a
              href={`tel:${line.number.replace(/[^\d+]/g, '')}`}
              className={`mt-3 flex items-center justify-between rounded-xl px-4 py-3 text-lg font-bold transition ${
                emphasis ? 'bg-white text-primary-dark hover:bg-accent-light' : 'bg-white text-primary hover:bg-primary-light'
              }`}
            >
              {line.number}
              <span className="text-xs font-bold uppercase tracking-wide">Call</span>
            </a>
          ) : (
            <p className="mt-2 text-sm opacity-80">No national line on file yet.</p>
          )}
          {line.url && (
            <a
              href={line.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-xs font-semibold underline underline-offset-2"
            >
              Find more crisis centres
            </a>
          )}
        </>
      )}
    </div>
  )
}

export default CrisisLineCard
