export type MentorProfile = {
  id: string
  fullName: string
  displayName: string
  firstName: string
  country: string
  flag: string
  university: string
  universityShort: string
  programType: string
  arrivalYear: string
  languages: string[]
  interests: string[]
  prompts: { question: string; answer: string }[]
  bio: string
  matchScore: number
}
