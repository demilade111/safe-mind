import api from '../../../shared/lib/axios'

export type Checkin = {
  id: string
  userId: string
  moodScore: number
  note: string | null
  checkedInAt: string
  checkinDate?: string
}

export type CrisisLine = {
  name: string
  number: string
  url?: string
}

export async function submitCheckin(moodScore: number, note?: string): Promise<Checkin> {
  const res = await api.post<Checkin>('/api/wellness/checkin', { moodScore, note })
  return res.data
}

export async function getHistory(limit = 90): Promise<Checkin[]> {
  const res = await api.get<Checkin[]>('/api/wellness/history', { params: { limit } })
  return Array.isArray(res.data) ? res.data : []
}

export async function getCrisisLine(country: string): Promise<CrisisLine> {
  const res = await api.get<CrisisLine>('/api/wellness/crisis-lines', { params: { country } })
  return res.data
}
