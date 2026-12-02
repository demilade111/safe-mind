import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AppShell from '../../../shared/components/AppShell'
import { SendIcon } from '../../matching/components/MatchingUi'
import { getAvatarColor, getInitials } from '../../matching/components/avatar.utils'
import useAuthStore from '../../auth/store/authStore'
import { MAX_MESSAGE_LENGTH, useChatRoom, useRooms } from '../hooks/useMessaging'
import type { RoomView } from '../api/messaging.api'

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function formatDay(iso: string) {
  const date = new Date(iso)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)
  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return date.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
}

function Avatar({ name, size = 'h-11 w-11' }: { name: string; size?: string }) {
  return (
    <div className={`flex ${size} shrink-0 items-center justify-center rounded-full text-sm font-bold ${getAvatarColor(name)}`}>
      {getInitials(name)}
    </div>
  )
}

function LockIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function RoomList({ rooms, activeId }: { rooms: RoomView[]; activeId?: string }) {
  return (
    <ul className="flex-1 overflow-y-auto">
      {rooms.map((room) => {
        const isActive = room.roomId === activeId
        return (
          <li key={room.roomId}>
            <Link
              to={`/chat/${room.roomId}`}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 border-l-4 px-5 py-4 transition hover:bg-surface ${
                isActive ? 'border-l-primary bg-primary-light/50' : 'border-l-transparent'
              }`}
            >
              <Avatar name={room.otherName} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-ink">{room.otherName}</p>
                <p className="truncate text-xs text-ink-muted">Tap to open conversation</p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function Conversation({ room, onBackHref }: { room: RoomView; onBackHref: string }) {
  const userId = useAuthStore((state) => state.user?.id)
  const { messages, sendMessage, connected, error, isLoading } = useChatRoom(room.roomId)
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages.length])

  function handleSend() {
    if (sendMessage(draft)) setDraft('')
  }

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface">
      <header className="flex items-center gap-3 border-b border-primary/10 bg-white px-4 py-3 sm:px-6">
        <Link to={onBackHref} className="-ml-1 rounded-full px-2 py-1 text-lg text-ink-muted md:hidden" aria-label="Back to conversations">
          ←
        </Link>
        <Avatar name={room.otherName} size="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink">{room.otherName}</p>
          <p className="flex items-center gap-1 text-[11px] text-ink-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-stone-300'}`} />
            {connected ? 'Connected' : 'Connecting…'}
          </p>
        </div>
        <Link to="/matches" className="hidden text-xs font-bold text-ink-muted hover:text-primary sm:block">
          Manage match
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <p className="mx-auto mb-5 flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-muted shadow-sm">
          <LockIcon />
          Messages are encrypted. Only display names are shown.
        </p>

        {isLoading && <p className="text-center text-sm text-ink-muted">Loading messages…</p>}

        {!isLoading && messages.length === 0 && (
          <div className="mx-auto mt-10 max-w-xs text-center">
            <p className="text-3xl" aria-hidden="true">👋</p>
            <p className="mt-2 font-bold text-ink">Say hello to {room.otherName}</p>
            <p className="mt-1 text-sm text-ink-muted">A simple “how was your week?” is a great way to start.</p>
          </div>
        )}

        <div className="space-y-1">
          {messages.map((message, index) => {
            const previous = messages[index - 1]
            const next = messages[index + 1]
            const newDay = !previous || new Date(previous.createdAt).toDateString() !== new Date(message.createdAt).toDateString()
            const isFirstInSequence = newDay || previous.senderId !== message.senderId
            const isLastInSequence = !next || next.senderId !== message.senderId
            const isMe = message.senderId === userId

            return (
              <div key={message.id}>
                {newDay && (
                  <p className="my-4 text-center text-[11px] font-bold uppercase tracking-widest text-ink-muted">
                    {formatDay(message.createdAt)}
                  </p>
                )}
                <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} ${isFirstInSequence ? 'mt-3' : ''}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed sm:max-w-[70%] ${
                      isMe ? 'rounded-2xl rounded-br-md bg-primary text-white' : 'rounded-2xl rounded-bl-md bg-white text-ink shadow-sm'
                    }`}
                  >
                    {message.content}
                  </div>
                  {isLastInSequence && (
                    <span className="mt-1 px-1 text-[11px] text-ink-muted">{formatTime(message.createdAt)}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <div ref={endRef} />
      </div>

      <div className="border-t border-primary/10 bg-white px-4 py-3 sm:px-6">
        {error && <p className="mb-2 text-center text-xs font-semibold text-red-600" role="alert">{error}</p>}
        <form
          className="mx-auto flex max-w-3xl items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
        >
          <label htmlFor="chat-input" className="sr-only">Message</label>
          <input
            id="chat-input"
            type="text"
            value={draft}
            maxLength={MAX_MESSAGE_LENGTH}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message ${room.otherName}…`}
            autoComplete="off"
            className="min-w-0 flex-1 rounded-full border border-stone-200 bg-surface px-5 py-3 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-primary/40"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!draft.trim()}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark disabled:opacity-40"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </section>
  )
}

function ChatPage() {
  const { roomId } = useParams()
  const role = useAuthStore((state) => state.user?.role)
  const { data: rooms = [], isLoading } = useRooms()

  const selected = rooms.find((room) => room.roomId === roomId)
  const desktopRoom = selected ?? rooms[0]

  return (
    <AppShell fullHeight>
      <main className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] top-14 flex bg-surface lg:static lg:h-screen">
        <aside className={`${selected ? 'hidden md:flex' : 'flex'} w-full shrink-0 flex-col border-r border-primary/10 bg-white md:w-80`}>
          <div className="border-b border-primary/10 px-5 py-5">
            <h1 className="text-xl font-bold tracking-tight text-ink">Messages</h1>
            <p className="mt-0.5 text-xs text-ink-muted">Private chats with your matches</p>
          </div>
          {isLoading ? (
            <p className="px-5 py-6 text-sm text-ink-muted">Loading conversations…</p>
          ) : rooms.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-3xl" aria-hidden="true">💬</p>
              <p className="mt-2 font-bold text-ink">No conversations yet</p>
              <p className="mt-1 text-sm text-ink-muted">
                {role === 'peer_mentor'
                  ? 'Accept a student request and your chat will open here.'
                  : 'Once a mentor accepts your request, your chat will open here.'}
              </p>
              {role !== 'peer_mentor' && (
                <Link to="/mentors" className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">
                  Find a mentor
                </Link>
              )}
            </div>
          ) : (
            <RoomList rooms={rooms} activeId={desktopRoom?.roomId} />
          )}
        </aside>

        {desktopRoom ? (
          <div className={`${selected ? 'flex' : 'hidden md:flex'} min-w-0 flex-1`}>
            <Conversation key={desktopRoom.roomId} room={desktopRoom} onBackHref="/chat" />
          </div>
        ) : (
          <div className="hidden flex-1 items-center justify-center text-sm text-ink-muted md:flex">
            Select a conversation
          </div>
        )}
      </main>
    </AppShell>
  )
}

export default ChatPage
