import { Link, useParams } from 'react-router-dom'
import { LogoMark } from '../../home/components/LogoMark'
import { activeRoom, mockMessages, mockRooms } from '../data/mockChat'
import { SendIcon } from '../../matching/components/MatchingUi'
import { getAvatarColor } from '../../matching/components/avatar.utils'

function ChatPage() {
  const { roomId } = useParams()
  const currentRoom = mockRooms.find((room) => room.id === roomId) ?? activeRoom

  return (
    <main className="flex h-screen flex-col bg-[#f9fafb]">
      <header className="flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3 lg:hidden">
        <Link to="/dashboard" className="flex items-center gap-2">
          <LogoMark className="h-8 w-8" />
          <span className="text-sm font-bold text-[#23634d]">Safe Mind</span>
        </Link>
        <Link to="/dashboard" className="text-sm font-semibold text-[#6b7280]">
          Back
        </Link>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-80 shrink-0 flex-col border-r border-gray-100 bg-white md:flex">
          <div className="border-b border-gray-100 px-5 py-5">
            <h1 className="text-xl font-bold tracking-tight text-[#1a1a1a]">Messages</h1>
          </div>
          <div className="flex-1 overflow-y-auto">
            {mockRooms.map((room) => {
              const isActive = room.id === currentRoom.id

              return (
                <Link
                  key={room.id}
                  to={`/chat/${room.id}`}
                  className={`flex items-start gap-3 border-b border-gray-50 px-5 py-4 transition hover:bg-gray-50 ${
                    isActive ? 'border-l-4 border-l-[#23634d] bg-[#e8f5f0]/50' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${getAvatarColor(room.displayName)}`}
                  >
                    {room.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-[#1a1a1a]">{room.displayName}</p>
                      <span className="shrink-0 text-xs text-[#6b7280]">{room.timestamp}</span>
                    </div>
                    <p className="mt-1 truncate text-sm text-[#6b7280]">{room.lastMessage}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col bg-[#f9fafb]">
          <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-4 sm:px-6">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${getAvatarColor(currentRoom.displayName)}`}
            >
              {currentRoom.initials}
            </div>
            <div>
              <p className="text-sm font-bold text-[#1a1a1a]">{currentRoom.displayName}</p>
              <p className="mt-0.5 inline-flex items-center gap-2 text-xs text-[#6b7280]">
                <span className="h-2 w-2 rounded-full bg-[#4bb67a]" />
                Online
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6">
            {mockMessages.map((message, index) => {
              const previous = mockMessages[index - 1]
              const next = mockMessages[index + 1]
              const isFirstInSequence = !previous || previous.sender !== message.sender
              const isLastInSequence = !next || next.sender !== message.sender
              const isMe = message.sender === 'me'

              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  {!isMe && isFirstInSequence && (
                    <span className="mb-1 px-1 text-xs font-semibold text-[#6b7280]">
                      {message.displayName}
                    </span>
                  )}
                  <div
                    className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed sm:max-w-[70%] ${
                      isMe
                        ? 'rounded-2xl rounded-tr-none bg-[#23634d] text-white'
                        : 'rounded-2xl rounded-tl-none bg-white text-[#1a1a1a] shadow-sm'
                    }`}
                  >
                    {message.text}
                  </div>
                  {isLastInSequence && (
                    <span className="mt-1 px-1 text-[11px] text-[#6b7280]">{message.time}</span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="border-t border-gray-100 bg-white px-4 py-4 shadow-[0_-8px_24px_-18px_rgba(0,0,0,0.25)] sm:px-6">
            <div className="mx-auto flex max-w-3xl items-center gap-3">
              <input
                type="text"
                readOnly
                placeholder="Type a message..."
                className="min-w-0 flex-1 rounded-full border border-gray-200 bg-[#f9fafb] px-5 py-3 text-sm text-[#1a1a1a] outline-none placeholder:text-[#6b7280]"
              />
              <button
                type="button"
                aria-label="Send message"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#23634d] text-white transition hover:bg-[#1a4a38]"
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ChatPage
