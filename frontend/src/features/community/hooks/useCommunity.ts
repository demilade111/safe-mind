import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFeed, createPost, getComments, createComment, type Comment } from '../api/community.api'

export const feedKey = (country: string) => ['community-feed', country]
export const commentsKey = (postId: string) => ['community-comments', postId]

export function useFeed(country: string) {
  return useQuery({
    queryKey: feedKey(country),
    queryFn: () => getFeed(country),
    enabled: !!country,
    staleTime: 1000 * 30,
  })
}

export function useCreatePost(country: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ content, imageUrl }: { content: string; imageUrl?: string }) =>
      createPost(country, content, imageUrl),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: feedKey(country) })
    },
  })
}

export function useComments(postId: string, enabled: boolean) {
  return useQuery({
    queryKey: commentsKey(postId),
    queryFn: () => getComments(postId),
    enabled,
    staleTime: 1000 * 30,
  })
}

export function useAddComment(postId: string, authorName: string) {
  const qc = useQueryClient()
  const key = commentsKey(postId)

  return useMutation({
    mutationFn: (content: string) => createComment(postId, content),

    onMutate: async (content) => {
      await qc.cancelQueries({ queryKey: key })

      const previous = qc.getQueryData<Comment[]>(key)

      const optimistic: Comment = {
        id: `temp-${crypto.randomUUID()}`,
        postId,
        content,
        createdAt: new Date().toISOString(),
        author: authorName,
        pending: true,
      }

      qc.setQueryData<Comment[]>(key, (old = []) => [...old, optimistic])

      return { previous }
    },

    onError: (_err, _content, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: key })
    },
  })
}
