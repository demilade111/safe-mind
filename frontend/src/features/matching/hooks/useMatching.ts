import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getMentors, getMyMatch, selectMentor, skipMatch, acceptMatch, getIncomingRequests, respondToMatch, endMatch } from '../api/matching.api'

export const MENTORS_KEY = ['mentors']
export const MY_MATCH_KEY = ['my-match']

export function useMentors() {
  return useQuery({
    queryKey: MENTORS_KEY,
    queryFn: getMentors,
    staleTime: 1000 * 60 * 5,
  })
}

export function useMyMatch() {
  return useQuery({
    queryKey: MY_MATCH_KEY,
    queryFn: getMyMatch,
    staleTime: 1000 * 60 * 5,
  })
}

export function useSelectMentor() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: selectMentor,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: MY_MATCH_KEY })
      qc.invalidateQueries({ queryKey: MENTORS_KEY })
    },
  })
}

export function useSkipMatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: skipMatch,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: MY_MATCH_KEY })
    },
  })
}

export function useAcceptMatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: acceptMatch,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: MY_MATCH_KEY })
    },
  })
}

export const INCOMING_KEY = ['incoming-requests']

export function useIncomingRequests() {
  return useQuery({
    queryKey: INCOMING_KEY,
    queryFn: getIncomingRequests,
    staleTime: 1000 * 60 * 2,
  })
}

export function useRespondToMatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ matchId, action }: { matchId: string; action: 'accept' | 'decline' }) =>
      respondToMatch(matchId, action),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: INCOMING_KEY })
    },
  })
}

export function useEndMatch() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: endMatch,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: MY_MATCH_KEY })
      qc.invalidateQueries({ queryKey: INCOMING_KEY })
      qc.invalidateQueries({ queryKey: ['chat-rooms'] })
    },
  })
}
