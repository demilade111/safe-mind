import { ArrowIcon, BookIcon, ChatIcon, ShieldIcon, StudentIcon } from '../../home/components/icons'

const actions = [
  {
    title: 'My chats',
    description: 'Continue conversations with your mentor or mentees.',
    Icon: ChatIcon,
    accent: 'bg-primary-light text-primary',
  },
  {
    title: 'My profile',
    description: 'Update your details, languages, and availability.',
    Icon: StudentIcon,
    accent: 'bg-white text-primary-dark',
  },
  {
    title: 'Resources',
    description: 'Guides for homesickness, culture shock, and academic pressure.',
    Icon: BookIcon,
    accent: 'bg-accent-light text-primary-dark',
  },
]

function QuickActions() {
  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="section-label">Quick actions</p>
          <h2 className="mt-3 text-2xl text-ink">Pick up where you left off</h2>
        </div>
        <button
          type="button"
          className="hidden items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:bg-red-100 sm:inline-flex"
        >
          <ShieldIcon className="h-4 w-4" />
          Crisis support
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {actions.map(({ title, description, Icon, accent }) => (
          <button
            key={title}
            type="button"
            className="group rounded-[1.75rem] border border-primary/10 bg-white p-6 text-left transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_20px_50px_-30px_rgba(22,59,48,0.45)]"
          >
            <div className={`feature-icon ${accent}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-5 text-base font-bold text-ink">{title}</p>
            <p className="mt-2 text-sm leading-6 text-ink-muted">{description}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary transition group-hover:gap-2">
              Open
              <ArrowIcon className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default QuickActions
