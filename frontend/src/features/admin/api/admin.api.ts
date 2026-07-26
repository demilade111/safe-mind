import api from '../../../shared/lib/axios'

export type WellnessTrend = {
  day: string
  averageMood: number
  checkinCount: number
}

export type ModerationCategory = 'safe' | 'spam' | 'harassment' | 'self_harm'
export type ModerationAction = 'allow' | 'auto_hidden' | 'crisis' | 'needs_review'

export type ModerationFlag = {
  id: string
  contentType: 'post' | 'comment'
  contentId: string
  authorId: string
  excerpt: string
  category: ModerationCategory
  confidence: string
  action: ModerationAction
  source: string
  status: 'pending' | 'resolved'
  createdAt: string
}

export type ActivitySummaryEntry = {
  eventType: string
  day: string
  count: number
}

export async function getWellnessTrends(): Promise<WellnessTrend[]> {
  const res = await api.get<WellnessTrend[]>('/api/wellness/admin/trends')
  return res.data
}

export async function getModerationFlags(): Promise<ModerationFlag[]> {
  const res = await api.get<ModerationFlag[]>('/api/moderation/flags')
  return res.data
}

export async function resolveModerationFlag(flagId: string): Promise<ModerationFlag> {
  const res = await api.patch<ModerationFlag>(`/api/moderation/flags/${flagId}`)
  return res.data
}

export async function getActivitySummary(): Promise<ActivitySummaryEntry[]> {
  const res = await api.get<ActivitySummaryEntry[]>('/api/notifications/analytics/summary')
  return res.data
}
