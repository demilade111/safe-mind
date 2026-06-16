import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { LogoMark } from '../../home/components/LogoMark'
import { createProfile } from '../api/auth.api'
import useAuthStore from '../store/authStore'

const COUNTRIES = [
  'Nigeria', 'India', 'China', 'Pakistan', 'Bangladesh', 'Ghana', 'Kenya',
  'Brazil', 'Mexico', 'Colombia', 'South Korea', 'Japan', 'Indonesia',
  'UK', 'Canada', 'Australia', 'Germany', 'France', 'Other',
]

const ARRIVAL_YEARS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025']

const LANGUAGES = [
  'English', 'French', 'Spanish', 'Arabic', 'Hindi', 'Mandarin',
  'Yoruba', 'Portuguese', 'Igbo', 'Hausa', 'Bengali', 'Swahili',
  'Korean', 'Japanese', 'German', 'Other',
]

const INTEREST_CATEGORIES = [
  {
    label: 'Studying',
    items: ['Computer Science', 'Business', 'Psychology', 'Engineering', 'Medicine', 'Law', 'Arts', 'Education', 'Economics'],
  },
  {
    label: 'Outside class',
    items: ['Music', 'Cooking', 'Sports', 'Gaming', 'Photography', 'Dancing', 'Fitness', 'Reading', 'Travel'],
  },
  {
    label: 'How I feel abroad',
    items: ['Excited', 'Homesick', 'Adventurous', 'Grateful', 'Still adjusting', 'Determined', 'Making it work'],
  },
]

const PROMPTS = [
  'The hardest part of moving abroad was...',
  'One thing I wish I knew before arriving...',
  'Back home, I was known for...',
  'My biggest cultural shock was...',
  'The first thing I do when I feel homesick...',
  'Ask me about...',
  'I am still figuring out...',
  'The best advice I can give a new international student...',
  'What keeps me going on hard days...',
]

function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
            i < step ? 'bg-primary' : 'bg-stone-200'
          }`}
        />
      ))}
    </div>
  )
}

function PillToggle({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
        selected
          ? 'border-primary bg-primary text-white'
          : 'border-stone-200 bg-white text-ink-muted hover:border-primary/40 hover:text-primary'
      }`}
    >
      {label}
    </button>
  )
}

type FormState = {
  fullName: string
  displayName: string
  homeCountry: string
  hostUniversity: string
  arrivalYear: string
  programType: string
  languages: string[]
  interests: string[]
  prompts: { question: string; answer: string }[]
  bio: string
  isAvailableAsMentor: boolean
}

function ProfileSetupPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const setProfile = useAuthStore((s) => s.setProfile)
  const isMentor = user?.role === 'peer_mentor'
  const totalSteps = isMentor ? 4 : 3

  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>({
    fullName: '',
    displayName: '',
    homeCountry: '',
    hostUniversity: '',
    arrivalYear: '',
    programType: 'undergraduate',
    languages: [],
    interests: [],
    prompts: [{ question: '', answer: '' }, { question: '', answer: '' }],
    bio: '',
    isAvailableAsMentor: true,
  })

  const set = (field: keyof FormState, value: unknown) =>
    setForm((p) => ({ ...p, [field]: value }))

  const toggleList = (field: 'languages' | 'interests', item: string) =>
    set(field, (form[field] as string[]).includes(item)
      ? (form[field] as string[]).filter((x) => x !== item)
      : [...(form[field] as string[]), item])

  const updatePrompt = (i: number, key: 'question' | 'answer', val: string) => {
    const updated = [...form.prompts]
    updated[i] = { ...updated[i], [key]: val }
    set('prompts', updated)
  }

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => {
      const promptBio = form.prompts
        .filter((p) => p.question && p.answer)
        .map((p) => `${p.question}\n${p.answer}`)
        .join('\n\n')

      return createProfile({
        fullName: form.fullName,
        displayName: form.displayName || undefined,
        homeCountry: form.homeCountry,
        hostUniversity: form.hostUniversity || undefined,
        programType: form.programType,
        arrivalYear: form.arrivalYear ? Number(form.arrivalYear) : undefined,
        languages: form.languages,
        isAvailableAsMentor: form.isAvailableAsMentor,
        bio: promptBio || form.bio || undefined,
        interests: form.interests.length ? form.interests : undefined,
      })
    },
    onSuccess: (profile) => {
      setProfile({
        fullName: profile.fullName,
        displayName: profile.displayName ?? '',
        homeCountry: profile.homeCountry,
        hostUniversity: profile.hostUniversity ?? '',
        programType: profile.programType ?? form.programType,
        arrivalYear: profile.arrivalYear ?? 0,
        languages: profile.languages,
      })
      navigate('/dashboard')
    },
  })

  const stepErrors: Record<number, string | null> = {
    1: !form.fullName.trim() || !form.homeCountry ? 'Full name and home country are required.' : null,
    2: form.languages.length === 0 ? 'Pick at least one language.' : null,
    3: null,
    4: null,
  }

  const canContinue = !stepErrors[step]

  const details = (error as unknown as { response?: { data?: { details?: Record<string, string[]> } } })
    ?.response?.data?.details
  const apiErrorMessage = details
    ? Object.values(details).flat().join(' ')
    : isError ? 'Something went wrong.' : null

  return (
    <main className="min-h-screen bg-surface px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-lg">
        <div className="flex items-center justify-center gap-2.5">
          <LogoMark className="h-9 w-9" />
          <span className="font-display text-2xl font-bold text-primary">SafeMind</span>
        </div>

        <div className="mt-8 rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_24px_80px_-40px_rgba(19,72,50,0.35)] sm:p-8">
          <ProgressBar step={step} total={totalSteps} />

          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-ink-muted">
            Step {step} of {totalSteps}
          </p>

          {/* ── Step 1: Basics ── */}
          {step === 1 && (
            <div className="mt-3 space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-ink">Let's set up your profile</h1>
                <p className="mt-1 text-sm text-ink-muted">Start with the basics.</p>
              </div>

              <label className="block">
                <span className="text-sm font-semibold text-ink">Full name</span>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  placeholder="Jide Adeyemi"
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-ink">Display name</span>
                <input
                  type="text"
                  value={form.displayName}
                  onChange={(e) => set('displayName', e.target.value)}
                  placeholder="Jide (how others see you in chat)"
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink">Home country</span>
                  <select
                    value={form.homeCountry}
                    onChange={(e) => set('homeCountry', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="" disabled>Select country</option>
                    {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-ink">Host university</span>
                  <input
                    type="text"
                    value={form.hostUniversity}
                    onChange={(e) => set('hostUniversity', e.target.value)}
                    placeholder="University of British Columbia"
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-ink">Year you arrived</span>
                  <select
                    value={form.arrivalYear}
                    onChange={(e) => set('arrivalYear', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="" disabled>Select year</option>
                    {ARRIVAL_YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                </label>

                <div>
                  <p className="text-sm font-semibold text-ink">Program type</p>
                  <div className="mt-2 flex gap-2">
                    {(['undergraduate', 'postgraduate', 'phd'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => set('programType', p)}
                        className={`flex-1 rounded-xl border py-2.5 text-xs font-bold capitalize transition ${
                          form.programType === p
                            ? 'border-primary bg-primary-light text-primary'
                            : 'border-stone-200 bg-surface text-ink-muted hover:border-primary/30'
                        }`}
                      >
                        {p === 'phd' ? 'PhD' : p === 'undergraduate' ? 'Undergrad' : 'Postgrad'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Languages + Interests ── */}
          {step === 2 && (
            <div className="mt-3 space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-ink">Your vibe</h1>
                <p className="mt-1 text-sm text-ink-muted">
                  Help your mentor (and future mentees) get to know you.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-ink">Languages you speak</p>
                <p className="mt-0.5 text-xs text-ink-muted">Pick all that apply</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <PillToggle
                      key={l}
                      label={l}
                      selected={form.languages.includes(l)}
                      onClick={() => toggleList('languages', l)}
                    />
                  ))}
                </div>
              </div>

              {INTEREST_CATEGORIES.map((cat) => (
                <div key={cat.label}>
                  <p className="text-sm font-semibold text-ink">{cat.label}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <PillToggle
                        key={item}
                        label={item}
                        selected={form.interests.includes(item)}
                        onClick={() => toggleList('interests', item)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Step 3: Prompts ── */}
          {step === 3 && (
            <div className="mt-3 space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-ink">Your story</h1>
                <p className="mt-1 text-sm text-ink-muted">
                  Answer 1–2 prompts so your mentor really gets you.
                </p>
              </div>

              {form.prompts.map((p, i) => (
                <div key={i} className="rounded-2xl border border-primary/10 bg-surface p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">
                    Prompt {i + 1}
                  </p>
                  <select
                    value={p.question}
                    onChange={(e) => updatePrompt(i, 'question', e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="" disabled>Choose a prompt...</option>
                    {PROMPTS.filter(
                      (q) => !form.prompts.some((op, oi) => oi !== i && op.question === q)
                    ).map((q) => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                  {p.question && (
                    <textarea
                      rows={3}
                      value={p.answer}
                      onChange={(e) => updatePrompt(i, 'answer', e.target.value)}
                      placeholder="Your answer..."
                      className="mt-3 w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ── Step 4: Mentor availability (mentor only) ── */}
          {step === 4 && isMentor && (
            <div className="mt-3 space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-ink">Mentor settings</h1>
                <p className="mt-1 text-sm text-ink-muted">Let students know you're open to connect.</p>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-primary/15 bg-primary-light p-4">
                <div>
                  <p className="text-sm font-bold text-primary-dark">Available to mentor?</p>
                  <p className="mt-0.5 text-xs text-primary-dark/70">
                    Students will be able to request a match with you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => set('isAvailableAsMentor', !form.isAvailableAsMentor)}
                  className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${
                    form.isAvailableAsMentor ? 'justify-end bg-primary' : 'justify-start bg-stone-300'
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
                </button>
              </div>

              <label className="block">
                <span className="text-sm font-semibold text-ink">Your bio</span>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Tell students about your experience abroad and what you can help with.
                </p>
                <textarea
                  rows={5}
                  value={form.bio}
                  onChange={(e) => set('bio', e.target.value)}
                  placeholder="I moved from Lagos for my MSc and remember how lonely the first winter felt..."
                  className="mt-2 w-full resize-none rounded-xl border border-stone-200 bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </label>
            </div>
          )}

          {(stepErrors[step] || apiErrorMessage) && (
            <p className="mt-4 text-sm text-red-500">{stepErrors[step] || apiErrorMessage}</p>
          )}

          <div className="mt-6 flex gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex-1 rounded-xl border border-stone-200 py-3 text-sm font-bold text-ink-muted transition hover:bg-stone-50"
              >
                ← Back
              </button>
            )}

            {step < totalSteps ? (
              <button
                type="button"
                disabled={!canContinue}
                onClick={() => setStep((s) => s + 1)}
                className="flex-1 rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark disabled:opacity-50"
              >
                Continue →
              </button>
            ) : (
              <button
                type="button"
                disabled={isPending || !canContinue}
                onClick={() => mutate()}
                className="flex-1 rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-[0_8px_20px_-10px_rgba(26,107,74,0.7)] transition hover:bg-primary-dark disabled:opacity-50"
              >
                {isPending ? 'Saving...' : 'Complete profile 🎉'}
              </button>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-ink-muted">
          You can always update your profile later from settings.
        </p>
      </div>
    </main>
  )
}

export default ProfileSetupPage
