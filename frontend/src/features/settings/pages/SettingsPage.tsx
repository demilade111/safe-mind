import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import AppShell from '../../../shared/components/AppShell'
import PageHeader from '../../../shared/components/PageHeader'
import { apiErrorMessage } from '../../../shared/lib/axios'
import useAuthStore, { type Profile } from '../../auth/store/authStore'
import { deleteProfile, updateProfile } from '../../auth/api/auth.api'
import { ARRIVAL_YEARS, COUNTRIES, INTEREST_CATEGORIES, LANGUAGES, PROGRAM_TYPES } from '../../auth/data/profileOptions'

const ROLE_LABEL = {
  student: 'Student',
  peer_mentor: 'Peer mentor',
  counselor: 'Counselor',
  admin: 'University admin',
} as const

const inputClass =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-primary/50 focus:ring-2 focus:ring-primary/10'

function Card({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-primary/10 bg-white">
      <div className="border-b border-primary/5 px-5 py-4 sm:px-6">
        <h2 className="font-bold text-ink">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
      </div>
      <div className="space-y-5 px-5 py-5 sm:px-6">{children}</div>
    </section>
  )
}

function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">{label}</label>
      {hint && <p className="mt-0.5 text-xs text-ink-muted">{hint}</p>}
      <div className="mt-2">{children}</div>
    </div>
  )
}

function Pill({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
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

function toForm(profile: Profile | null) {
  return {
    fullName: profile?.fullName ?? '',
    displayName: profile?.displayName ?? '',
    homeCountry: profile?.homeCountry ?? '',
    hostUniversity: profile?.hostUniversity ?? '',
    programType: profile?.programType ?? '',
    arrivalYear: profile?.arrivalYear ? String(profile.arrivalYear) : '',
    languages: profile?.languages ?? [],
    interests: profile?.interests ?? [],
    bio: profile?.bio ?? '',
    isAvailableAsMentor: profile?.isAvailableAsMentor ?? false,
  }
}

type FormState = ReturnType<typeof toForm>

function SettingsForm({ profile }: { profile: Profile }) {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const setProfile = useAuthStore((s) => s.setProfile)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const [form, setForm] = useState<FormState>(() => toForm(profile))
  const [saved, setSaved] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const isMentor = user?.role === 'peer_mentor'
  const dirty = JSON.stringify(form) !== JSON.stringify(toForm(profile))

  const set = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setSaved(false)
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const toggle = (field: 'languages' | 'interests', item: string) =>
    set(field, form[field].includes(item) ? form[field].filter((x) => x !== item) : [...form[field], item])

  const save = useMutation({
    mutationFn: () =>
      updateProfile({
        fullName: form.fullName.trim(),
        displayName: form.displayName.trim(),
        homeCountry: form.homeCountry,
        hostUniversity: form.hostUniversity.trim(),
        ...(form.programType ? { programType: form.programType } : {}),
        ...(form.arrivalYear ? { arrivalYear: Number(form.arrivalYear) } : {}),
        languages: form.languages,
        interests: form.interests,
        bio: form.bio.trim(),
        ...(isMentor ? { isAvailableAsMentor: form.isAvailableAsMentor } : {}),
      }),
    onSuccess: (updated) => {
      setProfile(updated)
      setForm(toForm(updated))
      setSaved(true)
    },
  })

  const remove = useMutation({
    mutationFn: deleteProfile,
    onSuccess: () => {
      clearAuth()
      navigate('/')
    },
  })

  const invalid = !form.fullName.trim() || !form.homeCountry || form.languages.length === 0

  return (
    <form
      className="mt-6 space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        if (!invalid) save.mutate()
      }}
    >
      <Card title="Your profile" description="This is what mentors and students see when you are matched.">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
            {(form.displayName || form.fullName || '?').slice(0, 1).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-ink">{form.displayName || form.fullName || 'Your name'}</p>
            <p className="text-sm text-ink-muted">{user?.role ? ROLE_LABEL[user.role] : ''}</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName">
            <input id="fullName" className={inputClass} value={form.fullName} maxLength={255} onChange={(e) => set('fullName', e.target.value)} />
          </Field>
          <Field label="Display name" hint="Shown in anonymous chat instead of your real name." htmlFor="displayName">
            <input id="displayName" className={inputClass} value={form.displayName} maxLength={100} placeholder="e.g. Ada" onChange={(e) => set('displayName', e.target.value)} />
          </Field>
          <Field label="Home country" htmlFor="homeCountry">
            <select id="homeCountry" className={inputClass} value={form.homeCountry} onChange={(e) => set('homeCountry', e.target.value)}>
              <option value="">Select a country</option>
              {[...new Set([form.homeCountry, ...COUNTRIES])].filter(Boolean).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="University" htmlFor="hostUniversity">
            <input id="hostUniversity" className={inputClass} value={form.hostUniversity} maxLength={255} placeholder="e.g. University of British Columbia" onChange={(e) => set('hostUniversity', e.target.value)} />
          </Field>
          <Field label="Program" htmlFor="programType">
            <select id="programType" className={inputClass} value={form.programType} onChange={(e) => set('programType', e.target.value)}>
              <option value="">Select a program</option>
              {PROGRAM_TYPES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Year you arrived" htmlFor="arrivalYear">
            <select id="arrivalYear" className={inputClass} value={form.arrivalYear} onChange={(e) => set('arrivalYear', e.target.value)}>
              <option value="">Select a year</option>
              {[...new Set([form.arrivalYear, ...ARRIVAL_YEARS])].filter(Boolean).sort().map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </Field>
        </div>
      </Card>

      <Card title="Languages & interests" description="Shared languages and interests help us find you a better match.">
        <Field label="Languages you speak">
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <Pill key={l} label={l} selected={form.languages.includes(l)} onClick={() => toggle('languages', l)} />
            ))}
          </div>
        </Field>
        {INTEREST_CATEGORIES.map((category) => (
          <Field key={category.label} label={category.label}>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <Pill key={item} label={item} selected={form.interests.includes(item)} onClick={() => toggle('interests', item)} />
              ))}
            </div>
          </Field>
        ))}
      </Card>

      <Card title="About you">
        <Field label="Bio" hint={`${form.bio.length}/1000`} htmlFor="bio">
          <textarea
            id="bio"
            rows={5}
            className={`${inputClass} resize-y`}
            value={form.bio}
            maxLength={1000}
            placeholder="A few lines about your journey abroad."
            onChange={(e) => set('bio', e.target.value)}
          />
        </Field>
        {isMentor && (
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-ink">Available as a mentor</span>
              <span className="block text-xs text-ink-muted">Turn off to stop receiving new match requests.</span>
            </span>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={form.isAvailableAsMentor}
              onChange={(e) => set('isAvailableAsMentor', e.target.checked)}
            />
            <span className="relative h-6 w-11 shrink-0 rounded-full bg-stone-300 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-primary peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30" />
          </label>
        )}
      </Card>

      <div className={`z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/10 bg-white/95 px-5 py-3 backdrop-blur ${dirty ? 'sticky bottom-24 shadow-[0_16px_40px_-24px_rgba(22,59,48,0.5)] lg:bottom-4' : ''}`}>
        <p className="text-sm" role="status">
          {save.isError ? (
            <span className="font-semibold text-red-600">{apiErrorMessage(save.error)}</span>
          ) : invalid ? (
            <span className="text-ink-muted">Name, country and at least one language are required.</span>
          ) : saved ? (
            <span className="font-semibold text-primary">Changes saved ✓</span>
          ) : dirty ? (
            <span className="text-ink-muted">You have unsaved changes.</span>
          ) : (
            <span className="text-ink-muted">Everything is up to date.</span>
          )}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!dirty || save.isPending}
            onClick={() => { setForm(toForm(profile)); setSaved(false) }}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-ink-muted transition hover:text-ink disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!dirty || invalid || save.isPending}
            className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            {save.isPending ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </div>

      <Card title="Account">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">Email</p>
            <p className="text-sm text-ink-muted">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => { clearAuth(); navigate('/login') }}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-ink transition hover:border-primary/40"
          >
            Log out
          </button>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50/60 p-4">
          <p className="text-sm font-bold text-red-700">Delete profile</p>
          <p className="mt-0.5 text-xs text-red-700/80">
            Removes your profile, so you will no longer appear to mentors or students. This cannot be undone.
          </p>
          {confirmDelete ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={remove.isPending}
                onClick={() => remove.mutate()}
                className="rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {remove.isPending ? 'Deleting…' : 'Yes, delete my profile'}
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)} className="px-3 py-2 text-xs font-bold text-ink-muted">
                Keep it
              </button>
              {remove.isError && <p className="w-full text-xs text-red-700">{apiErrorMessage(remove.error)}</p>}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="mt-3 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50"
            >
              Delete profile
            </button>
          )}
        </div>
      </Card>
    </form>
  )
}

function SettingsPage() {
  const profile = useAuthStore((s) => s.profile)

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
        <PageHeader eyebrow="Settings" title="Profile & account" description="Keep your details up to date so your matches stay relevant." />
        {profile ? (
          <SettingsForm profile={profile} />
        ) : (
          <div className="mt-10 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
      </div>
    </AppShell>
  )
}

export default SettingsPage
