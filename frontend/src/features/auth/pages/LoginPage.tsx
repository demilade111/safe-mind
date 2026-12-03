import { useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apiErrorMessage } from '@/shared/lib/axios'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import { useLogin } from '../hooks/useSignIn'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const location = useLocation()
  const expired = Boolean((location.state as { expired?: boolean } | null)?.expired)
  const { mutate, isPending, error } = useLogin()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    mutate({ email: email.trim(), password })
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to check in, chat with your peer, or find support near you."
      footer={
        <>
          New to Safe Mind?{' '}
          <Link to="/signup" className="font-bold text-primary hover:text-primary-dark">
            Create an account
          </Link>
        </>
      }
    >
      {expired && !error && (
        <p className="mb-5 rounded-xl bg-accent-light px-4 py-3 text-sm text-ink" role="status">
          Your session ended. Please sign in again.
        </p>
      )}
      {error && (
        <p className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {apiErrorMessage(error, 'Invalid email or password')}
        </p>
      )}
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
        <button
          type="submit"
          disabled={isPending || !email || !password}
          className="primary-button w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {isPending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default LoginPage
