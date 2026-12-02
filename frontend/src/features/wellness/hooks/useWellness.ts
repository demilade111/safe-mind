import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { submitCheckin, getHistory, getCrisisLine } from '../api/wellness.api'

export const HISTORY_KEY = ['checkin-history']

export function useCheckinHistory() {
  return useQuery({
    queryKey: HISTORY_KEY,
    queryFn: () => getHistory(),
    staleTime: 1000 * 60 * 5,
  })
}

export function useSubmitCheckin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ moodScore, note }: { moodScore: number; note?: string }) =>
      submitCheckin(moodScore, note),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: HISTORY_KEY })
    },
  })
}

export function useCrisisLine(country: string) {
  return useQuery({
    queryKey: ['crisis-line', country],
    queryFn: () => getCrisisLine(country),
    enabled: !!country,
    staleTime: Infinity,
  })
}
