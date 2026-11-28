import { useMemo, useState } from 'react'
import { ArrowUp, Heart, MessageCircle, Plus, Search } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { Modal } from '../components/Modal'
import {
  INITIAL_POSTS,
  POST_CATEGORIES,
  SAMPLE_COMMENTS,
  type Post,
  type PostCategory,
} from '../data'
import { cx } from '../lib'

type Filter = 'All' | PostCategory
const FILTERS: Filter[] = ['All', ...POST_CATEGORIES]

export function Community({ name }: { name: string }) {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS)
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [composing, setComposing] = useState(false)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (filter === 'All' || p.category === filter) &&
        (q === '' || p.text.toLowerCase().includes(q) || p.user.toLowerCase().includes(q)),
    )
  }, [posts, filter, query])

  const toggleLike = (id: number) =>
    setPosts((ps) =>
      ps.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p,
      ),
    )

  const addComment = (id: number) =>
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, comments: p.comments + 1 } : p)))

  const publish = (text: string, category: PostCategory) => {
    setPosts((ps) => [
      {
        id: Date.now(),
        user: name.toLowerCase().replace(/\s+/g, '.'),
        level: 8,
        time: 'Just now',
        category,
        text,
        likes: 0,
        comments: 0,
        liked: false,
      },
      ...ps,
    ])
    setFilter('All')
    setQuery('')
    setComposing(false)
  }

  return (
    <div>
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[44px] leading-[1.02] tracking-tight sm:text-6xl">Community</h1>
          <p className="mt-3 max-w-sm text-[15px] text-muted">
            People building better days, one small step at a time.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setComposing(true)}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-card bg-accent px-4 text-sm font-medium text-on-accent transition-opacity duration-150 hover:opacity-90"
        >
          <Plus size={16} aria-hidden="true" />
          New post
        </button>
      </header>

      <div className="relative mt-8">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts and people"
          aria-label="Search posts and people"
          className="h-11 w-full rounded-card border border-line bg-card pl-10 pr-4 text-sm outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:ring-[3px] focus:ring-accent/15"
        />
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {FILTERS.map((f) => {
          const active = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cx(
                'h-8 shrink-0 rounded-full border px-3.5 text-[13px] transition-colors duration-150',
                active
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-line bg-card text-muted hover:border-muted/60 hover:text-ink',
              )}
            >
              {f}
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-card border border-line bg-card px-6 py-12 text-center">
          <p className="font-serif text-2xl">No posts found</p>
          <p className="mt-2 text-sm text-muted">Try a different word or category.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('All')
              setQuery('')
            }}
            className="mt-5 h-9 rounded-card border border-line px-4 text-sm transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4">
          {visible.map((p, i) => (
            <li key={p.id}>
              <PostCard
                post={p}
                tone={i}
                onLike={() => toggleLike(p.id)}
                onComment={() => addComment(p.id)}
              />
            </li>
          ))}
        </ul>
      )}

      <NewPostModal
        open={composing}
        onClose={() => setComposing(false)}
        onPublish={publish}
      />
    </div>
  )
}

/* ---------- Post ---------- */

function PostCard({
  post,
  tone,
  onLike,
  onComment,
}: {
  post: Post
  tone: number
  onLike: () => void
  onComment: () => void
}) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [mine, setMine] = useState<string[]>([])
  const sample = [0, 1].map((k) => SAMPLE_COMMENTS[(post.id + k) % SAMPLE_COMMENTS.length])

  const submit = () => {
    const text = draft.trim()
    if (!text) return
    setMine((m) => [...m, text])
    setDraft('')
    onComment()
  }

  const action =
    'inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[13px] tabular-nums transition-colors duration-150'

  return (
    <article className="rounded-card border border-line bg-card p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <Avatar name={post.user} tone={post.id} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
            <span className="font-medium">{post.user}</span>
            <span className="text-muted">Level {post.level}</span>
          </p>
          <p className="mt-0.5 text-[13px] text-muted">{post.time}</p>
        </div>
        <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
          {post.category}
        </span>
      </div>

      <p className="mt-4 text-[15px] leading-[1.65]">{post.text}</p>

      <div className="-mb-1 -ml-2 mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onLike}
          aria-pressed={post.liked}
          aria-label={`Like, ${post.likes} likes`}
          className={cx(action, post.liked ? 'text-accent' : 'text-muted hover:text-ink')}
        >
          <Heart
            size={16}
            aria-hidden="true"
            className={post.liked ? 'fill-current' : 'fill-transparent'}
          />
          {post.likes}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={`Comments, ${post.comments}`}
          className={cx(action, open ? 'text-ink' : 'text-muted hover:text-ink')}
        >
          <MessageCircle size={16} aria-hidden="true" />
          {post.comments}
        </button>
      </div>

      {open && (
        <div className="fade-in mt-4 border-t border-line pt-4">
          <ul className="grid gap-3 text-sm">
            {sample.map((c) => (
              <li key={c.user}>
                <span className="font-medium">{c.user}</span>{' '}
                <span className="text-muted">{c.text}</span>
              </li>
            ))}
            {mine.map((t, i) => (
              <li key={i}>
                <span className="font-medium">you</span> <span className="text-muted">{t}</span>
              </li>
            ))}
          </ul>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add a comment"
              aria-label="Add a comment"
              className="h-10 min-w-0 flex-1 rounded-card border border-line bg-canvas px-3.5 text-sm outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:ring-[3px] focus:ring-accent/15"
            />
            <button
              type="submit"
              aria-label="Send comment"
              disabled={!draft.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-card bg-accent text-on-accent transition-opacity duration-150 hover:opacity-90 disabled:opacity-30"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </article>
  )
}

/* ---------- New post ---------- */

function NewPostModal({
  open,
  onClose,
  onPublish,
}: {
  open: boolean
  onClose: () => void
  onPublish: (text: string, category: PostCategory) => void
}) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState<PostCategory>('Mindset')

  const close = () => {
    setText('')
    onClose()
  }

  return (
    <Modal open={open} title="New post" onClose={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const t = text.trim()
          if (!t) return
          onPublish(t, category)
          setText('')
        }}
      >
        <label htmlFor="post-text" className="sr-only">
          What's on your mind?
        </label>
        <textarea
          id="post-text"
          autoFocus
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share a win, a lesson, or a question."
          className="mt-5 w-full resize-none rounded-card border border-line bg-canvas p-4 text-[15px] leading-relaxed outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:ring-[3px] focus:ring-accent/15"
        />

        <fieldset className="mt-5">
          <legend className="text-[13px] text-muted">Category</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {POST_CATEGORIES.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={cx(
                    'h-8 rounded-full border px-3.5 text-[13px] transition-colors duration-150',
                    active
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-line text-muted hover:border-muted/60 hover:text-ink',
                  )}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={close}
            className="h-10 rounded-card px-4 text-sm text-muted transition-colors duration-150 hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className="h-10 rounded-card bg-accent px-5 text-sm font-medium text-on-accent transition-opacity duration-150 hover:opacity-90 disabled:opacity-30"
          >
            Post
          </button>
        </div>
      </form>
    </Modal>
  )
}
