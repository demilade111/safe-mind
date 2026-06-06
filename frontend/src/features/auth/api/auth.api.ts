import api from '../../../shared/lib/axios'

export async function login(email: string, password: string) {
  const response = await api.post('/api/auth/login', { email, password })
  return response.data
}

export async function signup(email: string, password: string, role: string) {
  const response = await api.post('/api/auth/signup', { email, password, role })
  alert('signup')
  console.log(response)
  return response.data
}

export async function getMe() {
  const response = await api.get('/api/auth/me')
  return response.data
}

export async function getProfile() {
  const response = await api.get('/api/users/profile')
  return {
    fullName: response.data.full_name,
    displayName: response.data.display_name,
    homeCountry: response.data.home_country,
    hostUniversity: response.data.host_university,
    programType: response.data.program_type,
    arrivalYear: response.data.arrival_year,
    languages: response.data.languages,
  }
}

export async function createProfile(data: {
  fullName: string
  displayName: string
  homeCountry: string
  hostUniversity: string
  programType: string
  arrivalYear: number
  languages: string[]
  isAvailableAsMentor: boolean
  bio?: string
}) {
  const response = await api.post('/api/users/profile', {
    full_name: data.fullName,
    display_name: data.displayName,
    home_country: data.homeCountry,
    host_university: data.hostUniversity,
    program_type: data.programType,
    arrival_year: data.arrivalYear,
    languages: data.languages,
    is_available_as_mentor: data.isAvailableAsMentor,
    bio: data.bio,
  })
  return response.data
}
