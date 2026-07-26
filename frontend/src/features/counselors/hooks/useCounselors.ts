import { useQuery } from '@tanstack/react-query'
import { getCounselors } from '../api/counselors.api'

export const COUNSELORS_KEY = ['counselors']

export function useCounselors() {
  return useQuery({
    queryKey: COUNSELORS_KEY,
    queryFn: getCounselors,
    staleTime: 1000 * 60 * 5,
  })
}
