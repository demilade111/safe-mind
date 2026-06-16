import { useState } from 'react'
import { useComments, useAddComment } from '../hooks/useCommunity'
import useAuthStore from '../../auth/store/authStore'

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  return `${Math.floor(hours / 24)}d`
}

function CommentSection({ postId }: { postId: string }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')

  const profile = useAuthStore((s) => s.profile)
  const authorName = profile?.displayName || 'Anonymous'

  const { data: comments = [], isLoading } = useComments(postId, open)
  const addComment = useAddComment(postId, authorName)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    addComment.mutate(trimmed)
    setText('')
  }

  return (
    <div className="mt-4 border-t border-primary/10 pt-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-xs font-bold text-ink-muted transition hover:text-primary"
      >
        {open ? 'Hide comments' : 'View comments'}
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          {isLoading && <p className="text-xs text-ink-muted">Loading comments…</p>}

          {!isLoading && comments.length === 0 && (
            <p className="text-xs text-ink-muted">No comments yet. Be the first to reply.</p>
          )}

          {comments.map((c) => (
            <div
              key={c.id}
              className={`rounded-xl bg-surface px-3 py-2 ${c.pending ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary">{c.author}</span>
                <span className="text-[10px] text-ink-muted">
                  {c.pending ? 'sending…' : timeAgo(c.createdAt)}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-ink">{c.content}</p>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a reply…"
              maxLength={1000}
              className="flex-1 rounded-full border border-primary/15 bg-white px-4 py-2 text-sm text-ink outline-none transition focus:border-primary/40"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reply
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default CommentSection
