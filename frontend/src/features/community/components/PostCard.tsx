import CommentSection from './CommentSection'
import { type Post } from '../api/community.api'

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">
          {post.author.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-ink">{post.author}</p>
          <p className="text-[10px] text-ink-muted">{timeAgo(post.createdAt)}</p>
        </div>
      </div>

      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-ink">{post.content}</p>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt=""
          className="mt-3 max-h-80 w-full rounded-xl object-cover"
        />
      )}

      <p className="mt-3 text-xs text-ink-muted">
        {post.commentCount} {post.commentCount === 1 ? 'reply' : 'replies'}
      </p>

      <CommentSection postId={post.id} />
    </article>
  )
}

export default PostCard
