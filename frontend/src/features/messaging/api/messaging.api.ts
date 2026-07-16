import api from '../../../shared/lib/axios'

export type RoomView = {
  roomId: string
  matchId: string
  otherUserId: string
  otherName: string
}

export type ChatMessage = {
  id: string
  roomId: string
  senderId: string
  content: string
  createdAt: string
}

export async function getRooms(): Promise<RoomView[]> {
  const res = await api.get<RoomView[]>('/api/messages/rooms')
  return res.data
}

export async function getHistory(roomId: string): Promise<ChatMessage[]> {
  const res = await api.get<ChatMessage[]>(`/api/messages/rooms/${roomId}`)
  return res.data
}
