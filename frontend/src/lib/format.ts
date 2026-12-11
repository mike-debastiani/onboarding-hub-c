const dateFormat = new Intl.DateTimeFormat('de-CH', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})

/** Sanity-Datum (YYYY-MM-DD) → «5. Januar 2027» */
export function formatDate(value: string | null | undefined): string | null {
  if (!value) return null
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : dateFormat.format(date)
}

/** Reihenfolge der Zeitabschnitte (ENT-07, APP-04) */
export const TIMINGS = [
  {value: 'vor-start', label: 'Vor dem Start'},
  {value: 'tag-1', label: 'Tag 1'},
  {value: 'woche-1', label: 'Woche 1'},
  {value: 'monat-1', label: 'Monat 1'},
  {value: 'monat-2-3', label: 'Monat 2–3'},
] as const

/** Bezeichnungen der Modul-Kategorien (CMS-09, ENT-24), gleiche Werte wie im Studio */
export const CATEGORIES: Record<string, string> = {
  unternehmen: 'Unternehmen',
  fachlich: 'Fachlich',
  team: 'Mein Team',
  sicherheit: 'Sicherheit & Compliance',
  organisation: 'Organisation & Administration',
  entwicklung: 'Entwicklung & Feedback',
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
