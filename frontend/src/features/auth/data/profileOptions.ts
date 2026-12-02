export const COUNTRIES = [
  'Nigeria', 'India', 'China', 'Pakistan', 'Bangladesh', 'Ghana', 'Kenya',
  'Ethiopia', 'Egypt', 'South Africa', 'Brazil', 'Mexico', 'Colombia', 'Argentina',
  'South Korea', 'Japan', 'Indonesia', 'Philippines', 'Vietnam', 'Nepal', 'Sri Lanka',
  'Turkey', 'Ukraine', 'United Kingdom', 'United States', 'Canada', 'Australia',
  'Germany', 'France', 'Other',
]

const CURRENT_YEAR = new Date().getFullYear()

export const ARRIVAL_YEARS = Array.from({ length: 8 }, (_, i) => String(CURRENT_YEAR - 7 + i))

export const LANGUAGES = [
  'English', 'French', 'Spanish', 'Arabic', 'Hindi', 'Mandarin',
  'Yoruba', 'Portuguese', 'Igbo', 'Hausa', 'Bengali', 'Swahili',
  'Korean', 'Japanese', 'German', 'Other',
]

export const PROGRAM_TYPES = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'postgraduate', label: 'Postgraduate' },
  { value: 'phd', label: 'PhD' },
]

export const INTEREST_CATEGORIES = [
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
