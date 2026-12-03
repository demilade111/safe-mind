const ZONE_COUNTRIES: Record<string, string> = {
  'Europe/London': 'United Kingdom',
  'Europe/Belfast': 'United Kingdom',
  'Europe/Berlin': 'Germany',
  'Europe/Paris': 'France',
  'Europe/Istanbul': 'Turkey',
  'Europe/Kyiv': 'Ukraine',
  'Europe/Kiev': 'Ukraine',
  'Europe/Warsaw': 'Poland',
  'Africa/Lagos': 'Nigeria',
  'Africa/Accra': 'Ghana',
  'Africa/Nairobi': 'Kenya',
  'Africa/Cairo': 'Egypt',
  'Africa/Addis_Ababa': 'Ethiopia',
  'Africa/Dar_es_Salaam': 'Tanzania',
  'Africa/Johannesburg': 'South Africa',
  'Asia/Kolkata': 'India',
  'Asia/Calcutta': 'India',
  'Asia/Karachi': 'Pakistan',
  'Asia/Dhaka': 'Bangladesh',
  'Asia/Colombo': 'Sri Lanka',
  'Asia/Kathmandu': 'Nepal',
  'Asia/Shanghai': 'China',
  'Asia/Chongqing': 'China',
  'Asia/Urumqi': 'China',
  'Asia/Jakarta': 'Indonesia',
  'Asia/Makassar': 'Indonesia',
  'Asia/Jayapura': 'Indonesia',
  'Asia/Manila': 'Philippines',
  'Asia/Ho_Chi_Minh': 'Vietnam',
  'Asia/Saigon': 'Vietnam',
  'Asia/Yangon': 'Myanmar',
  'Asia/Rangoon': 'Myanmar',
  'America/Sao_Paulo': 'Brazil',
  'America/Mexico_City': 'Mexico',
  'America/Bogota': 'Colombia',
  'Pacific/Honolulu': 'United States',
}

const CANADA = [
  'Vancouver', 'Edmonton', 'Calgary', 'Winnipeg', 'Regina', 'Toronto', 'Montreal',
  'Halifax', 'St_Johns', 'Moncton', 'Whitehorse', 'Yellowknife',
]

const UNITED_STATES = [
  'New_York', 'Chicago', 'Denver', 'Los_Angeles', 'Phoenix', 'Anchorage', 'Detroit', 'Boise',
  'Indiana/Indianapolis', 'Kentucky/Louisville',
]

export function countryFromTimeZone(timeZone: string | undefined | null): string | null {
  if (!timeZone) return null
  if (ZONE_COUNTRIES[timeZone]) return ZONE_COUNTRIES[timeZone]
  const [region, ...rest] = timeZone.split('/')
  const city = rest.join('/')
  if (region === 'Australia') return 'Australia'
  if (region === 'Canada' || (region === 'America' && CANADA.includes(city))) return 'Canada'
  if (region === 'US' || (region === 'America' && UNITED_STATES.includes(city))) return 'United States'
  if (region === 'America' && city.startsWith('Argentina/')) return 'Argentina'
  if (region === 'Brazil') return 'Brazil'
  if (region === 'Mexico') return 'Mexico'
  return null
}

export function detectCurrentCountry(): string | null {
  try {
    return countryFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
  } catch {
    return null
  }
}
