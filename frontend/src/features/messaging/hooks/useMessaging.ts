import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { getToken } from '../../../shared/hooks/useToken'
import { API_URL } from '../../../shared/lib/config'
import { getHistory, getRooms, type ChatMessage } from '../api/messaging.api'

export const MAX_MESSAGE_LENGTH = 2000

export function useRooms() {
  return useQuery({
    queryKey: ['chat-rooms'],
    queryFn: getRooms,
    staleTime: 1000 * 30,
  })
}

export function useRoomHistory(roomId: string | undefined) {
  return useQuery({
    queryKey: ['chat-history', roomId],
    queryFn: () => getHistory(roomId as string),
    enabled: !!roomId,
    staleTime: 0,
  })
}

export function useChatRoom(roomId: string | undefined) {
  const { data: history, isLoading } = useRoomHistory(roomId)
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([])
  const [connected, setConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    if (!roomId) return

    const socket = io(API_URL, { auth: { token: getToken() } })
    socketRef.current = socket

    socket.on('connect', () => {
      setConnected(true)
      socket.emit('join', { roomId })
    })
    socket.on('disconnect', () => setConnected(false))
    socket.on('connect_error', () => {
      setConnected(false)
      setError('Reconnecting to chat…')
    })
    socket.on('error', (message: string) => setError(message))
    socket.on('message:received', (message: ChatMessage) => {
      if (message.roomId !== roomId) return
      setError(null)
      setLiveMessages((prev) => [...prev, message])
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [roomId])

  const messages = useMemo(() => {
    const byId = new Map<string, ChatMessage>()
    for (const message of [...(history ?? []), ...liveMessages]) byId.set(message.id, message)
    return [...byId.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  }, [history, liveMessages])

  const sendMessage = useCallback(
    (content: string) => {
      const trimmed = content.trim()
      if (!roomId || !trimmed) return false
      if (!socketRef.current?.connected) {
        setError('You are offline. Your message was not sent.')
        return false
      }
      socketRef.current.emit('message:send', { roomId, content: trimmed.slice(0, MAX_MESSAGE_LENGTH) })
      return true
    },
    [roomId]
  )

  return { messages, sendMessage, connected, error, isLoading }
}
