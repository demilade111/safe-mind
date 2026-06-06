import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { LogoMark } from '../../home/components/LogoMark'
import { BookIcon, ResearchIcon, StudentIcon } from '../../home/components/icons'
import { createProfile } from '../api/auth.api'
import useAuthStore from '../store/authStore'

const programs = [
  { value: 'undergraduate', Icon: StudentIcon, title: 'Undergraduate' },
  { value: 'postgraduate', Icon: BookIcon, title: 'Postgraduate' },
  { value: 'phd', Icon: ResearchIcon, title: 'PhD / Doctoral' },
]

const languageOptions = [
  'English', 'French', 'Spanish', 'Arabic',
  'Hindi', 'Mandarin', 'Yoruba', 'Portuguese', 'Other',
]

function ProfileSetupPage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const isPeerMentor = user?.role === 'peer_mentor'

  const [form, setForm] = useState({
    fullName: '',
    displayName: '',
    homeCountry: '',
    hostUniversity: '',
    arrivalYear: '',
    bio: '',
  })
  const [selectedProgram, setSelectedProgram] = useState('undergraduate')
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [isAvailableAsMentor, setIsAvailableAsMentor] = useState(true)

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language)
        ? prev.filter((item) => item !== language)
        : [...prev, language]
    )
  }

  const { mutate, isPending, isError } = useMutation({
    mutationFn: () => createProfile({
      fullName: form.fullName,
      displayName: form.displayName,
      homeCountry: form.homeCountry,
      hostUniversity: form.hostUniversity,
      programType: selectedProgram,
      arrivalYear: parseInt(form.arrivalYear),
      languages: selectedLanguages,
      isAvailableAsMentor,
      bio: form.bio,
    }),
    onSuccess: () => {
      navigate('/dashboard')
    },
  })

  return (
    <main className="min-h-screen bg-surface px-5 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex justify-center">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <span className="font-display text-2xl font-bold text-primary">SafeMind</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-primary-dark"
        >
          <span aria-hidden="true">←</span>
          Back to account setup
        </button>

        <section className="mt-4 rounded-[2rem] border border-primary/10 bg-white p-7 shadow-[0_28px_80px_-48px_rgba(19,72,50,0.4)] sm:p-10">
          <form
            className="space-y-9"
            onSubmit={(e) => { e.preventDefault(); mutate() }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Step 2 of 2</p>
              <h1 className="mt-3 text-3xl text-ink">Complete your profile</h1>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                Tell us about yourself so we can find the right peer mentor for you.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-ink">Personal details</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink">Full name</span>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your legal name"
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-ink">Display name</span>
                  <input
                    type="text"
                    value={form.displayName}
                    onChange={(e) => updateField('displayName', e.target.value)}
                    placeholder="How should we address you?"
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                  <span className="mt-2 block text-xs leading-5 text-ink-muted">
                    This is the name other users will see in chat — you can use a nickname
                  </span>
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-ink">Home country</span>
                  <select
                    value={form.homeCountry}
                    onChange={(e) => updateField('homeCountry', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="" disabled>Select your home country</option>
                    <option>Nigeria</option>
                    <option>India</option>
                    <option>China</option>
                    <option>Pakistan</option>
                    <option>UK</option>
                    <option>Canada</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-semibold text-ink">Host university</span>
                  <input
                    type="text"
                    value={form.hostUniversity}
                    onChange={(e) => updateField('hostUniversity', e.target.value)}
                    placeholder="University of Manchester"
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold text-ink">Arrival year</span>
                  <select
                    value={form.arrivalYear}
                    onChange={(e) => updateField('arrivalYear', e.target.value)}
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-surface px-4 py-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="" disabled>Select the year you arrived</option>
                    <option>2020</option>
                    <option>2021</option>
                    <option>2022</option>
                    <option>2023</option>
                    <option>2024</option>
                    <option>2025</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="border-t border-stone-200 pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Your background</p>
              <h2 className="mt-3 text-2xl text-ink">Help us find the right support</h2>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Choose the details that best describe your study experience.
              </p>

              <div className="mt-7 space-y-7">
                <fieldset>
                  <legend className="text-sm font-semibold text-ink">Program type</legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {programs.map(({ value, Icon, title }) => {
                      const isSelected = selectedProgram === value
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedProgram(value)}
                          className={`rounded-xl border p-4 text-left transition ${
                            isSelected
                              ? 'border-primary bg-primary-light ring-2 ring-primary/10'
                              : 'border-stone-200 bg-surface hover:border-primary/40'
                          }`}
                        >
                          <Icon className="h-6 w-6 text-primary" />
                          <span className="mt-3 block text-sm font-bold text-ink">{title}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">Languages spoken</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {languageOptions.map((language) => (
                      <label
                        key={language}
                        className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-sm text-ink transition ${
                          selectedLanguages.includes(language)
                            ? 'border-primary bg-primary-light'
                            : 'border-stone-200 bg-surface'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedLanguages.includes(language)}
                          onChange={() => toggleLanguage(language)}
                          className="h-4 w-4 rounded border-stone-300 accent-primary"
                        />
                        {language}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {isPeerMentor && (
                  <div className="rounded-2xl border border-primary/15 bg-primary-light p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      Peer mentor details
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-primary-dark">Are you available to mentor?</p>
                        <p className="mt-1 text-xs leading-5 text-primary-dark/70">
                          Let students know you are open to new peer connections.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isAvailableAsMentor}
                        onClick={() => setIsAvailableAsMentor((prev) => !prev)}
                        className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${
                          isAvailableAsMentor ? 'justify-end bg-primary' : 'justify-start bg-stone-300'
                        }`}
                      >
                        <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
                      </button>
                    </div>

                    <label className="mt-5 block">
                      <span className="text-sm font-semibold text-primary-dark">Bio</span>
                      <textarea
                        rows={4}
                        value={form.bio}
                        onChange={(e) => updateField('bio', e.target.value)}
                        placeholder="Tell students a bit about your experience studying abroad"
                        className="mt-2 w-full resize-none rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-stone-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {isError && (
              <p className="text-sm text-red-500">
                Something went wrong. Please check your details and try again.
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(26,107,74,0.75)] transition hover:bg-primary-dark disabled:opacity-60"
            >
              {isPending ? 'Saving...' : 'Complete Profile'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default ProfileSetupPage
