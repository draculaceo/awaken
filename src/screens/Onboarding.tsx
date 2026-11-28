import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Logo } from '../components/Logo'
import { GOAL_OPTIONS } from '../data'
import { cx } from '../lib'

const primary =
  'inline-flex h-12 items-center justify-center gap-2 rounded-card bg-accent px-6 text-[15px] font-medium text-on-accent transition-opacity duration-150 hover:opacity-90'
const ghost =
  'inline-flex h-12 items-center justify-center gap-2 rounded-card px-4 text-[15px] text-muted transition-colors duration-150 hover:text-ink'

export function Onboarding({ onDone }: { onDone: (name: string) => void }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goals, setGoals] = useState<string[]>([])

  const displayName = name.trim() || 'Sara'
  const toggleGoal = (g: string) =>
    setGoals((gs) => (gs.includes(g) ? gs.filter((x) => x !== g) : [...gs, g]))

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-8 sm:px-10 sm:pt-10">
        <Logo />
        <div className="flex items-center gap-2" role="img" aria-label={`Step ${step + 1} of 3`}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cx(
                'h-[2px] w-8 rounded-full transition-colors duration-200',
                i <= step ? 'bg-accent' : 'bg-line',
              )}
            />
          ))}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-6 py-12 sm:px-10">
        <div key={step} className="fade-in w-full max-w-xl">
          {step === 0 && (
            <>
              <h1 className="text-[56px] leading-[1] tracking-tight sm:text-7xl lg:text-[88px]">
                Your next chapter starts here.
              </h1>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
                Become who you're capable of becoming.
              </p>
              <div className="mt-10">
                <button type="button" onClick={() => setStep(1)} className={primary}>
                  Get started
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="text-[44px] leading-[1.02] tracking-tight sm:text-6xl">
                A few quick questions.
              </h1>

              <div className="mt-10">
                <label htmlFor="name" className="text-sm font-medium">
                  What should we call you?
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your first name"
                  autoComplete="given-name"
                  className="mt-3 h-12 w-full rounded-card border border-line bg-card px-4 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:ring-[3px] focus:ring-accent/15"
                />
              </div>

              <fieldset className="mt-8">
                <legend className="text-sm font-medium">What do you want to work on?</legend>
                <p className="mt-1 text-sm text-muted">Choose any that fit.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((g) => {
                    const on = goals.includes(g)
                    return (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleGoal(g)}
                        className={cx(
                          'inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-150',
                          on
                            ? 'border-accent bg-accent-soft text-accent'
                            : 'border-line bg-card text-muted hover:border-muted/60 hover:text-ink',
                        )}
                      >
                        {on && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
                        {g}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="mt-10 flex items-center gap-2">
                <button type="button" onClick={() => setStep(0)} className={ghost}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  Back
                </button>
                <button type="button" onClick={() => setStep(2)} className={primary}>
                  Continue
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-[44px] leading-[1.02] tracking-tight sm:text-6xl">
                You're all set, {displayName}.
              </h1>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
                {goals.length > 0
                  ? 'Your daily quests will start with these areas.'
                  : "We'll start with a balanced mix of areas."}
              </p>

              {goals.length > 0 && (
                <ul className="mt-8 max-w-sm divide-y divide-line border-y border-line">
                  {goals.map((g) => (
                    <li key={g} className="flex items-center justify-between py-3.5 text-[15px]">
                      {g}
                      <Check size={16} className="text-accent" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-10 flex items-center gap-2">
                <button type="button" onClick={() => setStep(1)} className={ghost}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  Back
                </button>
                <button type="button" onClick={() => onDone(displayName)} className={primary}>
                  Enter AWAKEN
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
