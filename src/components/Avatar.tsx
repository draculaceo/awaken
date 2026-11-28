import { cx } from '../lib'

type AvatarProps = {
  name: string
  size?: number
  /** alternates between two quiet tones */
  tone?: number
}

export function Avatar({ name, size = 40, tone = 0 }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'grid shrink-0 select-none place-items-center rounded-full border border-line font-serif leading-none',
        tone % 2 === 0 ? 'bg-accent-soft text-accent' : 'bg-canvas text-ink',
      )}
      style={{ width: size, height: size, fontSize: size * 0.46 }}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
