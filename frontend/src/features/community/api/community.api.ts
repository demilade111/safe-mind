import api from '../../../shared/lib/axios'

export type Post = {
  id: string
  content: string
  imageUrl: string | null
  country: string
  createdAt: string
  author: string
  commentCount: number
}

export type Comment = {
  id: string
  postId: string
  content: string
  createdAt: string
  author: string
  pending?: boolean
}

export async function getFeed(country: string): Promise<Post[]> {
  const res = await api.get<Post[]>('/api/community/posts', { params: { country } })
  return Array.isArray(res.data) ? res.data : []
}

export async function createPost(country: string, content: string, imageUrl?: string): Promise<Post> {
  const res = await api.post<Post>('/api/community/posts', { country, content, imageUrl })
  return res.data
}

export async function getComments(postId: string): Promise<Comment[]> {
  const res = await api.get<Comment[]>(`/api/community/posts/${postId}/comments`)
  return Array.isArray(res.data) ? res.data : []
}

export async function createComment(postId: string, content: string): Promise<Comment> {
  const res = await api.post<Comment>(`/api/community/posts/${postId}/comment`, { content })
  return res.data
}
