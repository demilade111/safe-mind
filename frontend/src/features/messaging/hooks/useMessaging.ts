import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { getToken } from '../../../shared/hooks/useToken'
import { getHistory, getRooms, type ChatMessage } from '../api/messaging.api'

const SOCKET_URL = 'http://localhost:3000'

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
  const { data: history } = useRoomHistory(roomId)
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([])
  const socketRef = useRef<Socket | null>(null)

  useEffect(() => {
    if (!roomId) return

    const socket = io(SOCKET_URL, { auth: { token: getToken() } })
    socketRef.current = socket

    socket.emit('join', { roomId })
    socket.on('message:received', (message: ChatMessage) => {
      setLiveMessages((prev) => [...prev.filter((m) => m.roomId === roomId), message])
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [roomId])

  const messages = [...(history ?? []), ...liveMessages.filter((m) => m.roomId === roomId)]

  const sendMessage = useCallback(
    (content: string) => {
      const trimmed = content.trim()
      if (!roomId || !trimmed) return
      socketRef.current?.emit('message:send', { roomId, content: trimmed })
    },
    [roomId]
  )

  return { messages, sendMessage }
}
