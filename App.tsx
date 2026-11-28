import { useEffect, useState } from 'react'
import { MessageCircle, Moon, Sun, User, Users, type LucideIcon } from 'lucide-react'
import { Avatar } from './components/Avatar'
import { Logo } from './components/Logo'
import { Community } from './screens/Community'
import { Mentor } from './screens/Mentor'
import { Onboarding } from './screens/Onboarding'
import { Profile } from './screens/Profile'
import { cx } from './lib'

type Tab = 'profile' | 'community' | 'mentor'

const TABS: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'mentor', label: 'Mentor', icon: MessageCircle },
]

export default function App() {
  const [entered, setEntered] = useState(false)
  const [name, setName] = useState('Sara')
  const [tab, setTab] = useState<Tab>('profile')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])

  if (!entered) {
    return (
      <Onboarding
        onDone={(n) => {
          setName(n)
          setEntered(true)
        }}
      />
    )
  }

  const themeToggle = (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid size-9 shrink-0 place-items-center rounded-card border border-line text-muted transition-colors duration-150 hover:text-ink"
    >
      {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  )

  const pane = (id: Tab) => (tab === id ? 'fade-in block' : 'hidden')
  const page = 'mx-auto w-full px-5 pb-28 pt-8 sm:px-8 lg:pb-20 lg:pt-12'

  return (
    <div className="min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-line px-5 py-8 lg:flex">
        <div className="px-3">
          <Logo />
        </div>
        <nav aria-label="Main" className="mt-10 grid gap-1">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex h-10 items-center gap-3 rounded-card border px-3 text-sm transition-colors duration-150',
                  active
                    ? 'border-line bg-card text-ink'
                    : 'border-transparent text-muted hover:text-ink',
                )}
              >
                <Icon size={18} aria-hidden="true" className={active ? 'text-accent' : undefined} />
                {label}
              </button>
            )
          })}
        </nav>
        <div className="mt-auto flex items-center gap-3 border-t border-line px-3 pt-5">
          <Avatar name={name} size={36} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="text-[13px] text-muted">Level 8</p>
          </div>
          {themeToggle}
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-canvas/90 px-5 backdrop-blur lg:hidden">
        <Logo className="text-[26px]" />
        {themeToggle}
      </header>

      <main className="lg:pl-60">
        <section className={pane('profile')}>
          <div className={cx(page, 'max-w-[1120px] lg:px-12')}>
            <Profile name={name} />
          </div>
        </section>
        <section className={pane('community')}>
          <div className={cx(page, 'max-w-[760px]')}>
            <Community name={name} />
          </div>
        </section>
        <section className={pane('mentor')}>
          <Mentor name={name} active={tab === 'mentor'} />
        </section>
      </main>

      {/* Mobile tab bar */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-canvas/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={active ? 'page' : undefined}
              className={cx(
                'flex h-16 flex-col items-center justify-center gap-1 text-[11px] transition-colors duration-150',
                active ? 'text-accent' : 'text-muted',
              )}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
