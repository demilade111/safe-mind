import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { LogoMark } from '../../home/components/LogoMark'
import { login, getProfile } from '../api/auth.api'
import useAuthStore from '../store/authStore'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { setAuth, setProfile } = useAuthStore()
  const navigate = useNavigate()

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => login(email, password),
    onSuccess: async (data) => {
      setAuth(data.user, data.token)
      try {
        const profile = await getProfile()
        setProfile(profile)
        navigate('/dashboard')
      } catch {
        navigate('/profile-setup')
      }
    },
  })

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-primary/10 bg-white p-7 shadow-[0_28px_80px_-42px_rgba(19,72,50,0.45)] sm:p-10">
        <div className="flex justify-center">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <span className="font-display text-2xl font-bold text-primary">SafeMind</span>
          </div>
        </div>

        <div className="mt-9 text-center">
          <h1 className="text-3xl text-ink">Welcome back</h1>
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Sign in to continue your support journey
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={(e) => { e.preventDefault(); mutate() }}>
          <label className="block">
            <span className="text-sm font-semibold text-ink">Email address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-ink">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>

          {isError && (
            <p className="text-sm text-red-500">
              {(error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Invalid email or password'}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(26,107,74,0.75)] transition hover:bg-primary-dark disabled:opacity-60"
          >
            {isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-ink-muted">
          Don&apos;t have an account?{' '}
          <a href="/signup" className="font-bold text-primary hover:text-primary-dark">
            Sign up
          </a>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
