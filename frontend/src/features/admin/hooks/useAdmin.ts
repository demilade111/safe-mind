import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getWellnessTrends,
  getModerationFlags,
  resolveModerationFlag,
  getActivitySummary,
} from '../api/admin.api'

export const WELLNESS_TRENDS_KEY = ['admin-wellness-trends']
export const MODERATION_FLAGS_KEY = ['admin-moderation-flags']
export const ACTIVITY_SUMMARY_KEY = ['admin-activity-summary']

export function useWellnessTrends() {
  return useQuery({
    queryKey: WELLNESS_TRENDS_KEY,
    queryFn: getWellnessTrends,
    staleTime: 1000 * 60,
  })
}

export function useModerationFlags() {
  return useQuery({
    queryKey: MODERATION_FLAGS_KEY,
    queryFn: getModerationFlags,
    staleTime: 1000 * 30,
  })
}

export function useResolveModerationFlag() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: resolveModerationFlag,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: MODERATION_FLAGS_KEY })
    },
  })
}

export function useActivitySummary() {
  return useQuery({
    queryKey: ACTIVITY_SUMMARY_KEY,
    queryFn: getActivitySummary,
    staleTime: 1000 * 60,
  })
}
