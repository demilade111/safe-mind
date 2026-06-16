import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { LogoMark } from '../../home/components/LogoMark'
import { CounselorIcon, MentorIcon, StudentIcon } from '../../home/components/icons'
import { signup } from '../api/auth.api'
import useAuthStore from '../store/authStore'

const roles = [
  {
    value: 'student',
    title: 'I am a student',
    description: "I'm looking for peer support",
    Icon: StudentIcon,
  },
  {
    value: 'peer_mentor',
    title: 'I am a peer mentor',
    description: 'I want to support other students',
    Icon: MentorIcon,
  },
  {
    value: 'counselor',
    title: 'I am a counselor',
    description: 'I am a licensed therapist',
    Icon: CounselorIcon,
  },
]

function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('student')
  const setAuth = useAuthStore((state) => state.setAuth)
  const navigate = useNavigate()

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => signup(email, password, selectedRole),
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      navigate('/profile-setup')
    },
  })

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-5 py-12">
      <section className="w-full max-w-xl rounded-[2rem] border border-primary/10 bg-white p-7 shadow-[0_28px_80px_-42px_rgba(19,72,50,0.45)] sm:p-10">
        <div className="flex justify-center">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <span className="font-display text-2xl font-bold text-primary">SafeMind</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Step 1 of 2</p>
          <h1 className="text-3xl text-ink">Create your account</h1>
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Join thousands of international students finding support
          </p>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => { e.preventDefault(); mutate() }}
        >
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
              placeholder="Create a secure password"
              className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>

          <fieldset>
            <legend className="text-sm font-semibold text-ink">How will you use SafeMind?</legend>
            <div className="mt-3 grid gap-3">
              {roles.map(({ value, title, description, Icon }) => {
                const isSelected = selectedRole === value
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedRole(value)}
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-primary bg-primary-light ring-2 ring-primary/10'
                        : 'border-stone-200 bg-surface hover:border-primary/40'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-primary text-white' : 'bg-white text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-ink">{title}</span>
                      <span className="mt-1 block text-sm leading-5 text-ink-muted">{description}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {isError && (
            <p className="text-sm text-red-500">
              {(error as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Something went wrong. Please try again.'}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(26,107,74,0.75)] transition hover:bg-primary-dark disabled:opacity-60"
          >
            {isPending ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-ink-muted">
          Already have an account?{' '}
          <a href="/login" className="font-bold text-primary hover:text-primary-dark">
            Sign in
          </a>
        </p>
      </section>
    </main>
  )
}

export default SignupPage
