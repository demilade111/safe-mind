import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import heroImage from '@/assets/safe-mind-peer-support.webp'
import { LogoMark } from '@/shared/ui/LogoMark'
import { CheckIcon, ShieldIcon } from '@/shared/ui/icons'

const promises = ['Display name only in chat', 'Messages encrypted at rest', 'Crisis line one tap away']

interface Props {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

function AuthLayout({ title, subtitle, children, footer }: Props) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex flex-col px-5 py-6 sm:px-10 lg:px-16">
        <Link to="/" className="flex w-fit items-center gap-3" aria-label="Safe Mind home">
          <LogoMark className="h-9 w-9" />
          <span className="font-display text-lg font-bold text-primary-dark">Safe Mind</span>
        </Link>

        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-ink-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 text-sm text-ink-muted">{footer}</div>
        </main>

        <p className="flex items-center gap-2 text-xs text-ink-muted">
          <ShieldIcon className="h-4 w-4 text-primary" />
          Peer support, not clinical care. In an emergency, call your local emergency number.
        </p>
      </div>

      <aside className="relative hidden overflow-hidden bg-primary-dark lg:block" aria-hidden="true">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[60%_center] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/40 to-primary-dark/10" />
        <div className="absolute inset-x-12 bottom-12">
          <div className="max-w-md rounded-3xl border border-white/15 bg-white/10 p-7 text-white backdrop-blur-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">From a peer mentor</p>
            <p className="mt-4 font-display text-2xl leading-snug">
              “My first winter away I didn’t know who to talk to. Now I get to be that person for
              someone else.”
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default AuthLayout
