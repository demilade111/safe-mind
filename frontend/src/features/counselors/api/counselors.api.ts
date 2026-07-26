import api from '../../../shared/lib/axios'

export type Counselor = {
  id: string
  userId: string
  fullName: string
  displayName: string | null
  homeCountry: string
  languages: string[]
  bio: string | null
  specialties: string[] | null
  yearsOfExperience: number | null
}

export async function getCounselors(): Promise<Counselor[]> {
  const res = await api.get<Counselor[]>('/api/users/counselors')
  return res.data
}
