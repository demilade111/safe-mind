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

export const mockMentors: MentorProfile[] = [
  {
    id: '1',
    fullName: 'Amara Okafor',
    displayName: 'Amara',
    firstName: 'Amara',
    country: 'Nigeria',
    flag: '🇳🇬',
    university: 'University of Manchester',
    universityShort: 'UoM',
    programType: 'Postgrad',
    arrivalYear: '2022',
    languages: ['English', 'Yoruba'],
    interests: ['Psychology', 'Music', 'Cooking', 'Still adjusting', 'Grateful'],
    prompts: [
      {
        question: 'The hardest part of moving abroad was...',
        answer: 'The first winter. Nobody tells you how dark it gets at 3pm in Manchester. I cried watching old Nollywood movies under three blankets.',
      },
      {
        question: 'One thing I wish I knew before arriving...',
        answer: 'That homesickness is not weakness. It means you had something worth missing.',
      },
    ],
    bio: 'I moved from Lagos for my MSc in Psychology and remember how lonely the first winter felt. Happy to talk about homesickness, finding community, and settling into Manchester without losing yourself.',
    matchScore: 92,
  },
  {
    id: '2',
    fullName: 'Raj Patel',
    displayName: 'Raj',
    firstName: 'Raj',
    country: 'India',
    flag: '🇮🇳',
    university: 'University of Toronto',
    universityShort: 'UofT',
    programType: 'PhD',
    arrivalYear: '2021',
    languages: ['English', 'Hindi', 'Gujarati'],
    interests: ['Computer Science', 'Gaming', 'Reading', 'Determined', 'Making it work'],
    prompts: [
      {
        question: 'Back home, I was known for...',
        answer: 'Always having a solution. Abroad I learned it is okay to not have one. That took two years.',
      },
      {
        question: 'What keeps me going on hard days...',
        answer: 'A 20-minute walk and a call home. Simple but it works every time.',
      },
    ],
    bio: 'PhD in Computer Science, originally from Ahmedabad. I know what it is like when family expects you to be fine abroad. I can help with academic pressure, imposter syndrome, and building a life outside the lab.',
    matchScore: 88,
  },
  {
    id: '3',
    fullName: 'Sofia Mendes',
    displayName: 'Sofi',
    firstName: 'Sofia',
    country: 'Brazil',
    flag: '🇧🇷',
    university: 'UBC',
    universityShort: 'UBC',
    programType: 'Postgrad',
    arrivalYear: '2023',
    languages: ['Portuguese', 'English', 'Spanish'],
    interests: ['Business', 'Dancing', 'Travel', 'Excited', 'Adventurous'],
    prompts: [
      {
        question: 'My biggest cultural shock was...',
        answer: 'That people here say "we should hang out sometime" and never follow up. Back in Brazil that means next weekend.',
      },
      {
        question: 'Ask me about...',
        answer: 'Finding community in a new city, navigating winter as someone from a warm country, or just surviving Vancouver rent.',
      },
    ],
    bio: 'Came to Vancouver for my MBA and struggled with culture shock more than I expected. I love helping new students find their footing — from making friends to navigating a new city in winter.',
    matchScore: 85,
  },
]

export const featuredMentor = mockMentors[0]
