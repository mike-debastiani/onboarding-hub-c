const dateFormat = new Intl.DateTimeFormat('de-CH', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})
const shortDateFormat = new Intl.DateTimeFormat('de-CH', {weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC'})
const zurichDay = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit'})

const DAY_MS = 86_400_000

/** Sanity-Datum (YYYY-MM-DD) → «5. Januar 2027» */
export function formatDate(value: string | null | undefined): string | null {
  if (!value) return null
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : dateFormat.format(date)
}

/** YYYY-MM-DD → «Mo., 14. Dezember» */
export function formatShortDate(value: string | null | undefined): string | null {
  if (!value) return null
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : shortDateFormat.format(date)
}

/** Heutiges Datum in der Schweiz als YYYY-MM-DD */
export function todayInZurich(now: Date = new Date()): string {
  return zurichDay.format(now)
}

function toUtc(value: string): number | null {
  const time = new Date(`${value}T00:00:00Z`).getTime()
  return Number.isNaN(time) ? null : time
}

/**
 * Tag im Onboarding → Kalenderdatum (ENT-25). Tag 1 = Startdatum, Tag 0 = Vortag.
 * Kalendertage, nicht Arbeitstage: Wochenenden fallen nicht heraus (H, siehe 04).
 */
export function dayToDate(startDate: string | null | undefined, day: number | null | undefined): string | null {
  if (!startDate || day === null || day === undefined) return null
  const start = toUtc(startDate)
  if (start === null) return null
  return new Date(start + (day - 1) * DAY_MS).toISOString().slice(0, 10)
}

/** Aktueller Tag im Onboarding (1 = Starttag), negativ oder 0 = noch nicht gestartet */
export function currentDay(startDate: string | null | undefined, today: string): number | null {
  if (!startDate) return null
  const start = toUtc(startDate)
  const now = toUtc(today)
  if (start === null || now === null) return null
  return Math.round((now - start) / DAY_MS) + 1
}

/** Tage von heute bis zu einem Datum */
export function daysUntil(date: string, today: string): number {
  return Math.round(((toUtc(date) ?? 0) - (toUtc(today) ?? 0)) / DAY_MS)
}

export function relativeDayLabel(date: string, today: string): string {
  const diff = daysUntil(date, today)
  if (diff === 0) return 'Heute'
  if (diff === 1) return 'Morgen'
  if (diff === -1) return 'Gestern'
  if (diff > 1 && diff < 7) return `In ${diff} Tagen`
  return formatShortDate(date) ?? date
}

/** Reihenfolge der Zeitabschnitte (ENT-07, APP-04) */
export const TIMINGS = [
  {value: 'vor-start', label: 'Vor dem Start'},
  {value: 'tag-1', label: 'Tag 1'},
  {value: 'woche-1', label: 'Woche 1'},
  {value: 'monat-1', label: 'Monat 1'},
  {value: 'monat-2-3', label: 'Monat 2–3'},
] as const

export function timingLabel(value: string | null | undefined): string {
  return TIMINGS.find((timing) => timing.value === value)?.label ?? 'Weitere'
}

/** Nur http(s)-Links ausgeben, alles andere verwerfen */
export function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null
  } catch {
    return null
  }
}

export function firstName(name: string | null | undefined): string {
  return (name ?? '').trim().split(/\s+/)[0] ?? ''
}

export function initials(name: string | null | undefined): string {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?'
}

export function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`
}
