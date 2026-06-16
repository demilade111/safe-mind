import { Link } from 'react-router-dom'
import { featuredMentor } from '../data/mockMentors'
import { ArrowIcon, CheckIcon } from '../../home/components/icons'
import { MentorAvatar } from '../components/MatchingUi'

type MyMatchCardProps = {
  state?: 'pending' | 'accepted' | 'none'
}

function ConfettiDecor() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden" aria-hidden="true">
      <span className="absolute left-[12%] top-4 h-2 w-2 rounded-full bg-[#23634d]/30" />
      <span className="absolute left-[28%] top-8 h-1.5 w-1.5 rounded-full bg-[#e2b94f]" />
      <span className="absolute left-[45%] top-3 h-2.5 w-2.5 rounded-full bg-[#23634d]/20" />
      <span className="absolute left-[62%] top-7 h-2 w-2 rounded-full bg-[#5c8f79]" />
      <span className="absolute left-[78%] top-5 h-1.5 w-1.5 rounded-full bg-[#23634d]/35" />
      <span className="absolute left-[88%] top-9 h-2 w-2 rotate-45 bg-[#e8f5f0]" />
      <span className="absolute left-[18%] top-14 h-3 w-1 rotate-12 rounded-full bg-[#23634d]/15" />
      <span className="absolute left-[72%] top-12 h-3 w-1 -rotate-12 rounded-full bg-[#23634d]/15" />
    </div>
  )
}

function NoMatchState() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-[2rem] bg-[#e8f5f0]" aria-hidden="true">
        <div className="relative h-16 w-16">
          <span className="absolute left-0 top-2 h-10 w-10 rounded-2xl bg-[#23634d]/15" />
          <span className="absolute right-0 top-0 h-8 w-8 rounded-full bg-[#23634d]/25" />
          <span className="absolute bottom-0 left-3 h-7 w-7 rounded-xl bg-[#23634d]/10" />
        </div>
      </div>
      <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#1a1a1a]">No mentor yet</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#6b7280]">
        Let&apos;s find someone who gets you
      </p>
      <Link
        to="/mentors"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#23634d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a4a38]"
      >
        Browse Mentors
        <ArrowIcon className="h-4 w-4" />
      </Link>
    </div>
  )
}

function PendingMatchState() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <ConfettiDecor />
      <div className="relative text-center">
        <h2 className="text-2xl font-bold tracking-tight text-[#1a1a1a]">
          You&apos;ve been matched! 🎉
        </h2>
        <div className="mt-6 flex justify-center">
          <MentorAvatar name={featuredMentor.fullName} size="xl" />
        </div>
        <h3 className="mt-5 text-xl font-bold text-[#1a1a1a]">{featuredMentor.fullName}</h3>
        <p className="mt-1 text-sm text-[#6b7280]">@{featuredMentor.displayName}</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#1a1a1a]">
          <span aria-hidden="true">{featuredMentor.flag}</span>
          {featuredMentor.country}
        </p>
        <span className="mt-4 inline-flex rounded-full bg-[#e8f5f0] px-4 py-1.5 text-sm font-semibold text-[#23634d]">
          {featuredMentor.matchScore}% Compatible
        </span>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#6b7280]">
          {featuredMentor.bio.slice(0, 140)}...
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="rounded-full border border-gray-300 px-4 py-3 text-sm font-semibold text-[#6b7280] transition hover:bg-gray-50"
          >
            Skip
          </button>
          <button
            type="button"
            className="rounded-full bg-[#23634d] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1a4a38]"
          >
            Accept Match
          </button>
        </div>
      </div>
    </div>
  )
}

function AcceptedMatchState() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 animate-[pulse_2s_ease-in-out_infinite] items-center justify-center rounded-full bg-[#e8f5f0]">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#23634d] text-white">
            <CheckIcon className="h-5 w-5" />
          </div>
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#1a1a1a]">
          You&apos;re connected ✓
        </h2>
        <div className="mt-6 flex justify-center">
          <MentorAvatar name={featuredMentor.fullName} size="lg" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">{featuredMentor.fullName}</h3>
        <p className="mt-1 text-sm text-[#6b7280]">@{featuredMentor.displayName}</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#1a1a1a]">
          <span aria-hidden="true">{featuredMentor.flag}</span>
          {featuredMentor.country}
        </p>
        <Link
          to="/chat/amara-okafor"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23634d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a4a38] sm:w-auto"
        >
          Open Chat
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}

function MyMatchCard({ state = 'none' }: MyMatchCardProps) {
  if (state === 'pending') return <PendingMatchState />
  if (state === 'accepted') return <AcceptedMatchState />
  return <NoMatchState />
}

export default MyMatchCard
