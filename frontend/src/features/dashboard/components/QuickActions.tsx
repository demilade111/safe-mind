import { Link } from 'react-router-dom'
import type { ComponentType } from 'react'
import { ChatIcon, StudentIcon, MoodIcon, CounselorIcon } from '../../home/components/icons'
import useAuthStore from '../../auth/store/authStore'

type Action = { title: string; Icon: ComponentType<{ className?: string }>; href: string }

const STUDENT_ACTIONS: Action[] = [
  { title: 'My chats', Icon: ChatIcon, href: '/chat' },
  { title: 'Browse mentors', Icon: StudentIcon, href: '/mentors' },
  { title: 'Mood insights', Icon: MoodIcon, href: '/wellness' },
]

const MENTOR_ACTIONS: Action[] = [
  { title: 'My chats', Icon: ChatIcon, href: '/chat' },
  { title: 'Community', Icon: StudentIcon, href: '/community' },
  { title: 'Edit profile', Icon: MoodIcon, href: '/settings' },
]

const COUNSELOR_ACTIONS: Action[] = [
  { title: 'Bookings', Icon: CounselorIcon, href: '/bookings' },
  { title: 'Community', Icon: StudentIcon, href: '/community' },
  { title: 'Edit profile', Icon: MoodIcon, href: '/settings' },
]

function QuickActions() {
  const role = useAuthStore((s) => s.user?.role)
  if (role === 'admin') return null

  const actions = role === 'peer_mentor' ? MENTOR_ACTIONS : role === 'counselor' ? COUNSELOR_ACTIONS : STUDENT_ACTIONS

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
