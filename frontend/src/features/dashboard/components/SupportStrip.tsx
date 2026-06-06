import { ChatIcon, ShieldIcon } from '../../home/components/icons'

function SupportStrip() {
  return (
    <section className="mt-8 overflow-hidden rounded-[1.75rem] border border-primary/10 bg-primary-dark text-white">
      <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">Need help now?</p>
          <h2 className="mt-3 text-2xl text-white sm:text-3xl">Support is available when things feel heavy</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/75">
            Safe Mind is not a crisis service. If you or someone else is in immediate danger, use
            local emergency services or a crisis line in your country.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-dark transition hover:bg-accent-light"
            >
              <ShieldIcon className="h-4 w-4" />
              Find crisis resources
            </button>
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <ChatIcon className="h-4 w-4" />
              Message your mentor
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 bg-white/5 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">This week</p>
          <ul className="mt-5 space-y-4">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Daily check-in reminder</p>
              <p className="mt-1 text-xs text-white/65">Take 30 seconds to notice how you feel.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Peer match available</p>
              <p className="mt-1 text-xs text-white/65">Students from Nigeria and India joined this week.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SupportStrip
