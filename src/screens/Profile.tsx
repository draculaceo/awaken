import { useMemo, useState } from 'react'
import { Calendar, Check, Flame } from 'lucide-react'
import { Ring } from '../components/Ring'
import { ProgressBar } from '../components/ProgressBar'
import { GOALS, HORIZONS, INITIAL_QUESTS, getWeek, type Horizon, type Quest } from '../data'
import { cx, formatToday, formatTarget, greetingFor } from '../lib'

const card = 'rounded-card border border-line bg-card'

export function Profile({ name }: { name: string }) {
  const now = useMemo(() => new Date(), [])

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-6 lg:gap-y-6">
      <header className="mb-2 lg:col-span-2 lg:mb-4">
        <p className="text-sm text-muted">{formatToday(now)}</p>
        <h1 className="mt-3 text-[44px] leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]">
          {greetingFor(now)}, {name}.
        </h1>
      </header>

      <LevelCard />
      <TodayCard />
      <GoalsSection />
      <WeeklyCard />
    </div>
  )
}

/* ---------- Level ---------- */

function LevelCard() {
  return (
    <section
      aria-label="Level"
      className={cx(card, 'p-6 lg:col-start-2 lg:row-start-2 lg:self-start')}
    >
      <div className="flex items-center gap-6">
        <Ring value={0.5} size={104}>
          <div className="text-center">
            <p className="text-xs text-muted">Level</p>
            <p className="font-serif text-[40px] leading-none">8</p>
          </div>
        </Ring>
        <div className="min-w-0">
          <p className="font-serif text-[34px] leading-none tabular-nums">
            1,250 <span className="font-sans text-sm text-muted">XP</span>
          </p>
          <p className="mt-2 text-sm text-muted">250 XP to Level 9</p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm">
        <Flame size={16} className="text-accent" aria-hidden="true" />
        <span>12-day streak</span>
      </div>
    </section>
  )
}

/* ---------- Today ---------- */

function TodayCard() {
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS)
  const done = quests.filter((q) => q.done).length

  const toggle = (id: string) =>
    setQuests((qs) => qs.map((q) => (q.id === id ? { ...q, done: !q.done } : q)))

  return (
    <section aria-label="Today" className={cx(card, 'p-6 lg:col-start-1 lg:row-span-2 lg:row-start-2')}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[28px] leading-none">Today</h2>
        <p className="text-sm tabular-nums text-muted" aria-live="polite">
          {done} of {quests.length} completed
        </p>
      </div>
      <div className="mt-5">
        <ProgressBar value={done / quests.length} label="Today's progress" />
      </div>

      <ul className="mt-2 divide-y divide-line">
        {quests.map((q) => (
          <li key={q.id} className="flex items-center gap-4 py-4">
            <button
              type="button"
              role="checkbox"
              aria-checked={q.done}
              aria-label={`${q.title}, ${q.done ? 'completed' : 'not completed'}`}
              onClick={() => toggle(q.id)}
              className={cx(
                'relative grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-150 after:absolute after:-inset-2.5 after:content-[""]',
                q.done
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-muted/50 text-transparent hover:border-accent hover:text-accent/40',
              )}
            >
              <Check size={13} strokeWidth={2.75} aria-hidden="true" />
            </button>
            <div className="min-w-0 flex-1">
              <p
                className={cx(
                  'text-[15px] leading-snug transition-colors duration-150',
                  q.done ? 'text-muted' : 'text-ink',
                )}
              >
                {q.title}
              </p>
              <p className="mt-1 text-[13px] text-muted">{q.category}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[13px] tabular-nums text-muted">{q.time}</p>
              <p className="mt-1 text-[13px] font-medium tabular-nums text-accent">+{q.xp} XP</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Goals ---------- */

function GoalsSection() {
  const [horizon, setHorizon] = useState<Horizon>('1 year')

  return (
    <section aria-label="Goals" className="mt-4 lg:col-span-2 lg:row-start-4 lg:mt-6">
      <h2 className="text-[28px] leading-none">Goals</h2>

      <div
        role="tablist"
        aria-label="Goal horizon"
        className="no-scrollbar mt-5 flex gap-7 overflow-x-auto border-b border-line"
      >
        {HORIZONS.map((h) => {
          const active = h === horizon
          return (
            <button
              key={h}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setHorizon(h)}
              className={cx(
                'relative shrink-0 whitespace-nowrap pb-3 text-sm transition-colors duration-150',
                active ? 'text-ink' : 'text-muted hover:text-ink',
              )}
            >
              {h}
              <span
                className={cx(
                  'absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent transition-opacity duration-150',
                  active ? 'opacity-100' : 'opacity-0',
                )}
              />
            </button>
          )
        })}
      </div>

      <div key={horizon} role="tabpanel" className="fade-in mt-6 grid gap-4 sm:grid-cols-2">
        {GOALS[horizon].map((g) => (
          <article key={g.id} className={cx(card, 'p-6')}>
            <p className="text-[13px] text-muted">{g.category}</p>
            <h3 className="mt-2 text-[24px] leading-[1.15]">{g.title}</h3>
            <div className="mt-6">
              <ProgressBar value={g.progress / 100} label={`${g.title} progress`} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-[13px]">
              <span className="tabular-nums">{g.progress}% complete</span>
              <span className="flex items-center gap-1.5 text-muted">
                <Calendar size={14} aria-hidden="true" />
                {formatTarget(g.target, g.weekday)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Weekly activity ---------- */

const CHART_MAX = 320

function WeeklyCard() {
  const week = useMemo(() => getWeek(), [])
  const total = week.reduce((sum, d) => sum + d.xp, 0)

  return (
    <section
      aria-label="Weekly activity"
      className={cx(card, 'p-6 lg:col-start-2 lg:row-start-3 lg:self-start')}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[28px] leading-none">This week</h2>
        <p className="text-sm tabular-nums text-muted">{total.toLocaleString('en-US')} XP</p>
      </div>

      <div className="relative mt-7 h-32">
        <div className="absolute inset-x-0 top-0 border-t border-line" />
        <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" />
        <div className="absolute inset-x-0 bottom-0 border-t border-line" />
        <div className="absolute inset-0 flex items-end justify-between px-1.5">
          {week.map((d) => (
            <div key={d.day} className="flex h-full flex-1 items-end justify-center">
              <div
                title={`${d.day}: ${d.xp} XP`}
                className={cx(
                  'relative w-3.5 rounded-t-[4px] transition-colors duration-150',
                  d.isToday ? 'bg-accent' : 'bg-accent/25 hover:bg-accent/50',
                )}
                style={{ height: `${Math.max(2, (d.xp / CHART_MAX) * 100)}%` }}
              >
                {d.isToday && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] font-medium tabular-nums">
                    {d.xp}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex justify-between px-1.5">
        {week.map((d) => (
          <span
            key={d.day}
            className={cx(
              'flex-1 text-center text-xs',
              d.isToday ? 'font-medium text-ink' : 'text-muted',
            )}
          >
            {d.day}
          </span>
        ))}
      </div>
    </section>
  )
}
