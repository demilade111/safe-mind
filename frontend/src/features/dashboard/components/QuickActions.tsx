import { Link } from 'react-router-dom'
import { ChatIcon, StudentIcon, BookIcon } from '../../home/components/icons'

const actions = [
  { title: 'My chats', Icon: ChatIcon, href: '/chat/amara-okafor' },
  { title: 'Browse mentors', Icon: StudentIcon, href: '/mentors' },
  { title: 'Resources', Icon: BookIcon, href: '#' },
]

function QuickActions() {
  return (
    <section>
      <p className="section-label">Quick actions</p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {actions.map(({ title, Icon, href }) => (
          <Link
            key={title}
            to={href}
            className="flex flex-col items-center gap-2 rounded-2xl border border-primary/10 bg-white px-3 py-4 text-center transition hover:border-primary/25 hover:bg-primary-light/40"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
              <Icon className="h-4 w-4" />
            </div>
            <p className="text-xs font-bold text-ink">{title}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default QuickActions
