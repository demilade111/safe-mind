import { Link } from 'react-router-dom'
import { useCrisisModal } from '@/features/crisis'
import { ArrowIcon, ChatIcon, GlobeIcon, MoodIcon, ShieldIcon } from '@/shared/ui/icons'

const needs = [
  {
    title: 'Someone who gets it',
    body: 'A peer mentor from your home country who has already made the move.',
    to: '/signup',
    Icon: GlobeIcon,
    tone: 'bg-primary-light text-primary',
  },
  {
    title: 'A place to talk',
    body: 'Anonymous one-to-one chat. Display name only, encrypted at rest.',
    to: '/signup',
    Icon: ChatIcon,
    tone: 'bg-accent-light text-[#8a6a14]',
  },
  {
    title: 'Notice how I feel',
    body: 'A 30-second daily check-in with streaks and gentle trends.',
    to: '/signup',
    Icon: MoodIcon,
    tone: 'bg-[#f6e2d3] text-[#9a4f22]',
  },
]

function NeedsChooser() {
  const openCrisis = useCrisisModal((s) => s.open)

  return (
    <section id="support" className="bg-white py-20">
      <div className="section-shell">
        <h2 className="text-center text-3xl text-ink sm:text-4xl">What do you need right now?</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {needs.map(({ title, body, to, Icon, tone }) => (
            <Link
              key={title}
              to={to}
              className="group flex flex-col rounded-3xl border border-stone-200 bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_50px_-30px_rgba(22,59,48,0.45)]"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-lg font-bold text-ink">{title}</p>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{body}</p>
              <span className="mt-5 flex items-center gap-1 text-sm font-bold text-primary">
                Get started
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <button
            type="button"
            onClick={openCrisis}
            className="group flex flex-col rounded-3xl bg-primary-dark p-6 text-left text-white transition hover:-translate-y-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-accent">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <p className="mt-5 text-lg font-bold">Help right now</p>
            <p className="mt-2 flex-1 text-sm leading-6 text-white/70">
              See the crisis line where you are and back home. No account needed.
            </p>
            <span className="mt-5 flex items-center gap-1 text-sm font-bold text-accent">
              Show crisis lines
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default NeedsChooser
