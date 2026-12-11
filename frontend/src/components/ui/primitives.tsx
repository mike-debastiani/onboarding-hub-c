import Link from 'next/link'
import type {ComponentProps, ReactNode} from 'react'
import {initials} from '@/lib/format'

/*
 * Basis-Komponenten im Stil der Designvorlage (docs/design/design-system.md).
 * Buttons sind Pillen mit mindestens 44 px Höhe (A11Y-07).
 */

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse'

const buttonBase =
  'nv-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium disabled:cursor-not-allowed disabled:opacity-60'

const buttonVariants: Record<Variant, string> = {
  primary: 'bg-ink text-canvas shadow-[var(--shadow-button)] hover:bg-ink/85',
  secondary: 'border border-line bg-card text-ink hover:border-ink',
  ghost: 'text-ink hover:bg-surface',
  // weisse Pille für dunkle Flächen (bg-night), in beiden Modi gleich
  inverse: 'bg-on-night text-night hover:bg-on-night/90',
}

export function buttonClass(variant: Variant = 'primary', extra = '') {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  ...props
}: ComponentProps<typeof Link> & {variant?: Variant}) {
  return <Link {...props} className={buttonClass(variant, className)} />
}

export function Eyebrow({icon, children, className = ''}: {icon?: ReactNode; children: ReactNode; className?: string}) {
  return (
    <p className={`inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted ${className}`}>
      {icon}
      {children}
    </p>
  )
}

/** Seitentitel mit zweiter, grauer Zeile wie in der Vorlage */
export function PageTitle({title, sub, as = 'h1'}: {title: ReactNode; sub?: ReactNode; as?: 'h1' | 'h2'}) {
  const Tag = as
  return (
    <Tag className="font-display text-[2rem] text-ink sm:text-[2.75rem]">
      {title}
      {sub && (
        <>
          <br />
          <span className="text-ink-muted">{sub}</span>
        </>
      )}
    </Tag>
  )
}

export function SectionTitle({id, children, action}: {id: string; children: ReactNode; action?: ReactNode}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <h2 id={id} className="font-display text-[1.625rem] text-ink sm:text-[2rem]">
        {children}
      </h2>
      {action}
    </div>
  )
}

export function Card({children, className = '', as = 'div'}: {children: ReactNode; className?: string; as?: 'div' | 'article' | 'section' | 'li'}) {
  const Tag = as
  return <Tag className={`rounded-[var(--radius-card)] border border-line bg-card p-5 sm:p-6 ${className}`}>{children}</Tag>
}

export function Badge({children, tone = 'neutral', icon}: {children: ReactNode; tone?: 'neutral' | 'accent' | 'warm' | 'dark'; icon?: ReactNode}) {
  const tones = {
    neutral: 'bg-surface-strong text-ink-muted',
    accent: 'bg-accent-soft text-accent-strong',
    warm: 'bg-warm-soft text-warm',
    dark: 'bg-night text-on-night',
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {icon}
      {children}
    </span>
  )
}

export function Avatar({name, size = 'md', tone = 'light'}: {name: string | null | undefined; size?: 'sm' | 'md' | 'lg'; tone?: 'light' | 'dark'}) {
  const sizes = {sm: 'size-8 text-xs', md: 'size-11 text-sm', lg: 'size-14 text-base'}
  const tones = {light: 'bg-accent-soft text-accent-strong', dark: 'bg-on-night/10 text-on-night'}
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium ${sizes[size]} ${tones[tone]}`}>
      {initials(name)}
    </span>
  )
}

/** Kennzahl im Stil der Dashboard-Karten der Vorlage (Serif-Zahl) */
export function StatCard({label, value, hint}: {label: string; value: ReactNode; hint?: ReactNode}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-card p-4 sm:p-5">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="font-display mt-2 text-[2rem] text-ink sm:text-[2.5rem]">{value}</p>
      {hint && <p className="mt-1 text-sm text-ink-subtle">{hint}</p>}
    </div>
  )
}

export function Container({children, className = ''}: {children: ReactNode; className?: string}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}
