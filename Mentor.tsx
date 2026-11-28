import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { ProgressBar } from '../components/ProgressBar'
import {
  CONSISTENCY,
  GENERIC_REPLY,
  MENTOR_CHIPS,
  SUGGESTED_QUESTS,
  WEEK_PLAN,
  getWeek,
  type MentorChip,
} from '../data'
import { cx } from '../lib'

type CardKind = 'stats' | 'plan' | 'quests'
type Msg = { id: number; role: 'mentor' | 'user'; text: string; card?: CardKind }

const CHIP_REPLIES = (name: string): Record<MentorChip, { text: string; card: CardKind }> => ({
  'Review my progress': {
    text: `Here's how your week looks so far, ${name}. You're building real momentum.`,
    card: 'stats',
  },
  'Create my daily quests': {
    text: 'Here are five quests for today, matched to the goals you are working on.',
    card: 'quests',
  },
  'Build a weekly plan': {
    text: "Here's a balanced plan for the next seven days. Change anything that doesn't fit your week.",
    card: 'plan',
  },
})

export function Mentor({ name, active }: { name: string; active: boolean }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 0,
      role: 'mentor',
      text: `Hello, ${name}. I'm your AWAKEN mentor. What would you like to work on today?`,
    },
  ])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    const el = listRef.current
    if (active && el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, active])

  const send = (text: string, reply: { text: string; card?: CardKind }) => {
    if (typing) return
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text }])
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, role: 'mentor', ...reply }])
      setTyping(false)
    }, 1400)
  }

  const submit = () => {
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')
    send(text, { text: GENERIC_REPLY })
  }

  return (
    <div className="flex h-[calc(100dvh-7.5rem-env(safe-area-inset-bottom))] flex-col lg:h-dvh">
      <header className="mx-auto w-full max-w-[720px] px-5 pb-4 pt-6 sm:px-8 lg:pt-12">
        <h1 className="text-[44px] leading-[1.02] tracking-tight sm:text-6xl">Mentor</h1>
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto border-t border-line">
        <div className="mx-auto grid w-full max-w-[720px] gap-6 px-5 py-6 sm:px-8">
          {messages.map((m) =>
            m.role === 'user' ? (
              <div key={m.id} className="fade-in flex justify-end">
                <p className="max-w-[85%] rounded-card bg-accent px-4 py-3 text-[15px] leading-relaxed text-on-accent">
                  {m.text}
                </p>
              </div>
            ) : (
              <div key={m.id} className="fade-in flex items-start gap-3">
                <MentorMark />
                <div className="min-w-0 flex-1">
                  <p className="inline-block max-w-[92%] rounded-card border border-line bg-card px-4 py-3 text-[15px] leading-relaxed">
                    {m.text}
                  </p>
                  {m.card && (
                    <div className="mt-3 max-w-[540px]">
                      {m.card === 'stats' && <StatsCard />}
                      {m.card === 'plan' && <PlanCard />}
                      {m.card === 'quests' && <QuestsCard />}
                    </div>
                  )}
                </div>
              </div>
            ),
          )}

          {typing && (
            <div className="fade-in flex items-center gap-3" role="status" aria-label="Mentor is typing">
              <MentorMark />
              <div className="flex h-[46px] items-center gap-1.5 rounded-card border border-line bg-card px-4">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="typing-dot size-1.5 rounded-full bg-muted"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line bg-canvas">
        <div className="mx-auto w-full max-w-[720px] px-5 pb-4 pt-3 sm:px-8 lg:pb-6">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {MENTOR_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={typing}
                onClick={() => send(chip, CHIP_REPLIES(name)[chip])}
                className="h-9 shrink-0 rounded-full border border-line bg-card px-4 text-[13px] transition-colors duration-150 hover:border-accent hover:text-accent disabled:opacity-50 disabled:hover:border-line disabled:hover:text-ink"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Message your mentor"
              aria-label="Message your mentor"
              className="h-12 min-w-0 flex-1 rounded-card border border-line bg-card px-4 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:ring-[3px] focus:ring-accent/15"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim() || typing}
              className="grid size-12 shrink-0 place-items-center rounded-card bg-accent text-on-accent transition-opacity duration-150 hover:opacity-90 disabled:opacity-30"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function MentorMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-card font-serif text-[17px] leading-none"
    >
      a<span className="text-accent">.</span>
    </span>
  )
}

/* ---------- Reply cards ---------- */

const replyCard = 'rounded-card border border-line bg-card'

function StatsCard() {
  const xp = getWeek().reduce((sum, d) => sum + d.xp, 0)
  const stats = [
    { label: 'XP earned', value: xp.toLocaleString('en-US') },
    { label: 'Day streak', value: '12' },
    { label: 'Level', value: '8' },
  ]

  return (
    <div className={cx(replyCard, 'p-5')}>
      <p className="font-serif text-[22px] leading-none">This week</p>
      <dl className="mt-5 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-1.5 font-serif text-[28px] leading-none tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-3.5 border-t border-line pt-5">
        {CONSISTENCY.map((c) => (
          <div key={c.label} className="grid grid-cols-[3rem_1fr_2.5rem] items-center gap-3 text-[13px]">
            <span className="text-muted">{c.label}</span>
            <ProgressBar value={c.value / 100} label={`${c.label} consistency`} />
            <span className="text-right tabular-nums">{c.value}%</span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">
        Your strongest days start before 9 am. Protect that window.
      </p>
    </div>
  )
}

function PlanCard() {
  return (
    <div className={replyCard}>
      <div className="px-5 pt-5">
        <p className="font-serif text-[22px] leading-none">Your week ahead</p>
        <p className="mt-2 text-[13px] text-muted">Seven days, one focus each.</p>
      </div>
      <ol className="mt-3 divide-y divide-line border-t border-line">
        {WEEK_PLAN.map((d) => (
          <li key={d.day} className="flex gap-4 px-5 py-3.5">
            <span className="w-8 shrink-0 pt-0.5 text-[13px] text-muted">{d.day}</span>
            <div className="min-w-0">
              <p className="text-[15px] leading-snug">{d.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{d.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function QuestsCard() {
  const total = SUGGESTED_QUESTS.reduce((sum, q) => sum + q.xp, 0)
  return (
    <div className={replyCard}>
      <div className="px-5 pt-5">
        <p className="font-serif text-[22px] leading-none">Today's quests</p>
        <p className="mt-2 text-[13px] text-muted">Five steps, about three hours in total.</p>
      </div>
      <ul className="mt-3 divide-y divide-line border-t border-line">
        {SUGGESTED_QUESTS.map((q) => (
          <li key={q.title} className="flex items-center gap-4 px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-snug">{q.title}</p>
              <p className="mt-1 text-[13px] text-muted">{q.category}</p>
            </div>
            <span className="shrink-0 text-[13px] font-medium tabular-nums text-accent">+{q.xp} XP</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-5 py-3.5 text-[13px] tabular-nums text-muted">
        {total} XP available today
      </p>
    </div>
  )
}
