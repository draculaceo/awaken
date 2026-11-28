import { cx } from '../lib'

export function Logo({ className = 'text-[28px]' }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="awaken"
      className={cx('select-none font-serif leading-none tracking-tight text-ink', className)}
    >
      awaken<span className="text-accent">.</span>
    </span>
  )
}
