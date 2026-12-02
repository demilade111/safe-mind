import api from '../../../shared/lib/axios'
import { type MentorProfile } from '../types'

export type ApiMentor = {
  id: string
  userId: string
  fullName: string
  displayName: string | null
  homeCountry: string
  hostUniversity: string | null
  programType: string | null
  arrivalYear: number | null
  languages: string[]
  isAvailableAsMentor: boolean
  bio?: string | null
  interests?: string[] | null
  matchScore: number
}

export type MatchStatus = 'pending' | 'accepted' | 'skipped' | 'ended'

export type MatchResult = {
  match: {
    id: string
    studentId: string
    mentorId: string
    matchScore: string
    status: MatchStatus
    matchedAt: string
    createdAt: string
  }
  mentor: Omit<ApiMentor, 'matchScore'>
}

const countryFlags: Record<string, string> = {
  Nigeria: '🇳🇬', India: '🇮🇳', Brazil: '🇧🇷', Ghana: '🇬🇭',
  Kenya: '🇰🇪', China: '🇨🇳', Pakistan: '🇵🇰', Bangladesh: '🇧🇩',
  Mexico: '🇲🇽', Colombia: '🇨🇴', Egypt: '🇪🇬', Ethiopia: '🇪🇹',
  Indonesia: '🇮🇩', Philippines: '🇵🇭', Vietnam: '🇻🇳', Turkey: '🇹🇷',
  'South Africa': '🇿🇦', Argentina: '🇦🇷', Ukraine: '🇺🇦', Poland: '🇵🇱',
  Nepal: '🇳🇵', 'Sri Lanka': '🇱🇰', Myanmar: '🇲🇲', Tanzania: '🇹🇿',
  'South Korea': '🇰🇷', Japan: '🇯🇵', 'United Kingdom': '🇬🇧', 'United States': '🇺🇸',
  Canada: '🇨🇦', Australia: '🇦🇺', Germany: '🇩🇪', France: '🇫🇷',
}

export function flagFor(country: string): string {
  return countryFlags[country] ?? '🌍'
}

function splitBio(bio: string): { prompts: { question: string; answer: string }[]; text: string } {
  const blocks = bio.split(/\n\n+/).map((block) => block.trim()).filter(Boolean)
  const prompts: { question: string; answer: string }[] = []
  const rest: string[] = []
  for (const block of blocks) {
    const [first, ...others] = block.split('\n')
    if (first.endsWith('...') && others.length) {
      prompts.push({ question: first, answer: others.join(' ').trim() })
    } else {
      rest.push(block)
    }
  }
  return { prompts, text: rest.join('\n\n') }
}

export function toMentorProfile(mentor: ApiMentor): MentorProfile {
  const firstName = mentor.fullName.split(' ')[0]
  const bioParts = splitBio(mentor.bio ?? '')
  const university = mentor.hostUniversity ?? 'Unknown'
  const universityWords = university.split(' ')
  const universityShort =
    universityWords.length >= 3
      ? universityWords.map((w) => w[0]).join('')
      : universityWords[0]

  return {
    id: mentor.userId,
    fullName: mentor.fullName,
    displayName: mentor.displayName ?? firstName,
    firstName,
    country: mentor.homeCountry,
    flag: flagFor(mentor.homeCountry),
    university,
    universityShort,
    programType: mentor.programType ?? 'Student',
    arrivalYear: mentor.arrivalYear ? String(mentor.arrivalYear) : '—',
    languages: mentor.languages ?? [],
    interests: mentor.interests ?? [],
    prompts: bioParts.prompts,
    bio: bioParts.text,
    matchScore: Math.round(mentor.matchScore * 100),
  }
}

export async function getMentors(): Promise<MentorProfile[]> {
  const res = await api.get<ApiMentor[]>('/api/matching/mentors')
  return res.data.map(toMentorProfile)
}

export async function getMyMatch(): Promise<MatchResult[]> {
  const res = await api.get<MatchResult[]>('/api/matching/my-match')
  return Array.isArray(res.data) ? res.data : []
}

export async function selectMentor(mentorId: string): Promise<MatchResult> {
  const res = await api.post<MatchResult>(`/api/matching/select/${mentorId}`)
  return res.data
}

export async function skipMatch(): Promise<MatchResult> {
  const res = await api.post<MatchResult>('/api/matching/skip')
  return res.data
}

export async function acceptMatch(): Promise<MatchResult> {
  const res = await api.post<MatchResult>('/api/matching/accept')
  return res.data
}

export type IncomingRequest = {
  match: {
    id: string
    studentId: string
    mentorId: string
    matchScore: string
    status: MatchStatus
    matchedAt: string
    createdAt: string
  }
  student: Omit<ApiMentor, 'matchScore' | 'isAvailableAsMentor'>
}

export async function getIncomingRequests(): Promise<IncomingRequest[]> {
  const res = await api.get<IncomingRequest[]>('/api/matching/incoming')
  return Array.isArray(res.data) ? res.data : []
}

export async function respondToMatch(matchId: string, action: 'accept' | 'decline'): Promise<void> {
  await api.patch(`/api/matching/${matchId}/respond`, { action })
}

export async function endMatch(matchId: string): Promise<void> {
  await api.post(`/api/matching/${matchId}/end`)
}
