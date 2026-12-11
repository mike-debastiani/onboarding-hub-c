/**
 * Fortschritt barrierefrei (A11Y-04): role="progressbar" mit Wert und Text «x von y».
 * Der sichtbare Text trägt die Information, die Farbe ist nur Zusatz (A11Y-03).
 */
export function ProgressBar({
  done,
  total,
  label,
  tone = 'light',
  showText = true,
}: {
  done: number
  total: number
  label: string
  tone?: 'light' | 'dark'
  showText?: boolean
}) {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0
  const track = tone === 'dark' ? 'bg-on-night/15' : 'bg-surface-strong'
  const fill = tone === 'dark' ? 'bg-on-night' : 'bg-accent'
  const text = tone === 'dark' ? 'text-ink-on-dark-muted' : 'text-ink-muted'
  return (
    <div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${done} von ${total} erledigt`}
        className={`h-2 w-full overflow-hidden rounded-full ${track}`}
      >
        <div className={`nv-progress-fill h-full rounded-full ${fill}`} style={{width: `${percent}%`}} />
      </div>
      {showText && (
        <p className={`mt-2 text-sm ${text}`}>{total > 0 ? `${done} von ${total} erledigt` : 'Zum Lesen, nichts abzuhaken'}</p>
      )}
    </div>
  )
}

/** Ring für die Gesamtübersicht. Der Wert steht als Text in der Mitte. */
export function ProgressRing({done, total, label, size = 112}: {done: number; total: number; label: string; size?: number}) {
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const ratio = total > 0 ? done / total : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} von ${total} erledigt`}
      className="relative shrink-0"
      style={{width: size, height: size}}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="-rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-on-night)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
        />
      </svg>
      <span aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center text-on-night">
        <span className="font-display text-[1.75rem] leading-none">{Math.round(ratio * 100)}%</span>
      </span>
    </div>
  )
}
