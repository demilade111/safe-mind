import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { apiErrorMessage } from '@/shared/lib/axios'
import { CounselorIcon, MentorIcon, StudentIcon } from '@/shared/ui/icons'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import { useSignup } from '../hooks/useSignIn'

const roles = [
  { value: 'student', title: 'Student', description: 'Looking for peer support', Icon: StudentIcon },
  { value: 'peer_mentor', title: 'Peer mentor', description: 'Ready to support others', Icon: MentorIcon },
  { value: 'counselor', title: 'Counselor', description: 'Licensed professional', Icon: CounselorIcon },
]

const MIN_PASSWORD = 8

function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const { mutate, isPending, error } = useSignup()
  const passwordTooShort = password.length > 0 && password.length < MIN_PASSWORD

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (password.length < MIN_PASSWORD) return
    mutate({ email: email.trim(), password, role })
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Step 1 of 2. Next you’ll tell us a little about home so we can find someone who gets it."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-primary hover:text-primary-dark">
            Sign in
          </Link>
        </>
      }
    >
      {error && (
        <p className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {apiErrorMessage(error, 'We could not create your account.')}
        </p>
      )}
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">I’m joining as a</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {roles.map(({ value, title, description, Icon }) => {
              const active = role === value
              return (
                <label
                  key={value}
                  className={`flex cursor-pointer flex-col gap-2 rounded-2xl border p-3 transition focus-within:ring-4 focus-within:ring-primary/10 ${
                    active ? 'border-primary bg-primary-light/60' : 'border-stone-200 hover:border-primary/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    checked={active}
                    onChange={() => setRole(value)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      active ? 'bg-primary text-white' : 'bg-surface-warm text-primary'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold text-ink">{title}</span>
                  <span className="hidden text-xs leading-4 text-ink-muted sm:block">{description}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <FormField
          label="Email address"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          hint={passwordTooShort ? `${MIN_PASSWORD - password.length} more characters to go` : undefined}
        />
        <button
          type="submit"
          disabled={isPending || !email || password.length < MIN_PASSWORD}
          className="primary-button w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {isPending ? 'Creating account…' : 'Continue'}
        </button>
        <p className="text-center text-xs leading-5 text-ink-muted">
          Your real name is never shown to other students. You choose a display name next.
        </p>
      </form>
    </AuthLayout>
  )
}

export default SignupPage
