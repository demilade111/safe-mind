import api from '../../../shared/lib/axios'
import { type MentorProfile } from '../data/mockMentors'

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
}

export function toMentorProfile(mentor: ApiMentor): MentorProfile {
  const firstName = mentor.fullName.split(' ')[0]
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
    flag: countryFlags[mentor.homeCountry] ?? '🌍',
    university,
    universityShort,
    programType: mentor.programType ?? 'Student',
    arrivalYear: mentor.arrivalYear ? String(mentor.arrivalYear) : '—',
    languages: mentor.languages ?? [],
    interests: [],
    prompts: [],
    bio: '',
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
