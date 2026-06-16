import { useState } from 'react'
import { useCreatePost } from '../hooks/useCommunity'

function PostComposer({ country }: { country: string }) {
  const [content, setContent] = useState('')
  const createPost = useCreatePost(country)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = content.trim()
    if (!trimmed) return
    createPost.mutate(
      { content: trimmed },
      { onSuccess: () => setContent('') }
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm"
    >
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={`Share something with students from ${country}…`}
        maxLength={2000}
        rows={3}
        className="w-full resize-none rounded-xl border border-primary/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-primary/40"
      />

      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] text-ink-muted">Posting anonymously as your display name</span>
        <button
          type="submit"
          disabled={!content.trim() || createPost.isPending}
          className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {createPost.isPending ? 'Posting…' : 'Post'}
        </button>
      </div>

      {createPost.isError && (
        <p className="mt-2 text-xs text-red-500">Could not post. Please try again.</p>
      )}
    </form>
  )
}

export default PostComposer
