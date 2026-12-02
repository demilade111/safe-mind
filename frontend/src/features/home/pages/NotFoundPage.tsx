import { Link } from 'react-router-dom'
import { LogoMark } from '../components/LogoMark'

function NotFoundPage() {
  return (
    <main className="hero-glow flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-12 w-12" />
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">404</p>
      <h1 className="mt-2 text-3xl font-bold text-ink">This page wandered off</h1>
      <p className="mt-2 max-w-sm text-ink-muted">The link may be old or mistyped. Let&apos;s get you back somewhere familiar.</p>
      <Link to="/" className="primary-button mt-8">Back to home</Link>
    </main>
  )
}

export default NotFoundPage
