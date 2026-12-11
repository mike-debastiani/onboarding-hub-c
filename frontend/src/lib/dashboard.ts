import {currentDay, dayToDate, daysUntil, safeUrl, TIMINGS, timingLabel} from './format'
import {countDone, timingStartDay, trackItems, type TrackItem} from './progress/items'
import type {OnboardingFull} from '@/sanity/lib/onboardings'

/**
 * Auswertung für Dashboard, Team und Ressourcen (APP-09, APP-10, APP-11).
 * Reine Funktionen: arbeiten nur mit Onboardings, die der GROQ-Filter für die Person
 * bereits freigegeben hat (ENT-20), und dem Fortschritt aus Clerk (ENT-26).
 */

type Person = {_id: string; name: string | null; email: string | null; roleName: string | null}

export type OnboardingSummary = {
  id: string
  slug: string
  title: string
  summary: string | null
  startDate: string | null
  day: number | null
  items: TrackItem[]
  done: number
  total: number
  phases: {value: string; label: string; done: number; total: number}[]
  moduleCount: number
}

export type AgendaEntry = {
  key: string
  kind: 'event' | 'milestone' | 'task'
  title: string
  date: string
  time: string | null
  location: string | null
  onboardingTitle: string
  href: string
  done: boolean
}

export type NextStep = TrackItem & {onboardingTitle: string; href: string; date: string | null}

export type ContactEntry = {
  person: Person
  relation: string | null
  reasons: string[]
  onboardings: string[]
}

export type ResourceEntry = {
  title: string
  url: string
  description: string | null
  kind: string
  onboardingTitle: string
}

export function summarize(onboardings: OnboardingFull[], progress: Record<string, string[]>, today: string) {
  const summaries: OnboardingSummary[] = onboardings.map((onboarding) => {
    const items = trackItems(onboarding.modules)
    const done = new Set(progress[onboarding._id] ?? [])
    const phases = TIMINGS.map((timing) => {
      const phaseItems = items.filter((item) => item.timing === timing.value)
      return {value: timing.value, label: timing.label, total: phaseItems.length, done: countDone(phaseItems, done)}
    }).filter((phase) => phase.total > 0)
    return {
      id: onboarding._id,
      slug: onboarding.slug ?? '',
      title: onboarding.title ?? 'Onboarding',
      summary: onboarding.summary,
      startDate: onboarding.startDate,
      day: currentDay(onboarding.startDate, today),
      items,
      done: countDone(items, done),
      total: items.length,
      phases,
      moduleCount: onboarding.modules?.length ?? 0,
    }
  })

  const total = summaries.reduce((sum, s) => sum + s.total, 0)
  const done = summaries.reduce((sum, s) => sum + s.done, 0)

  // Nächste Schritte: offene Einheiten, nach Zeitpunkt im Plan und Fälligkeit
  const nextSteps: NextStep[] = summaries
    .flatMap((summary, order) => {
      const doneSet = new Set(progress[summary.id] ?? [])
      return summary.items
        .filter((item) => !doneSet.has(item.id))
        .map((item) => ({
          ...item,
          onboardingTitle: summary.title,
          href: `/onboardings/${summary.slug}#modul-${item.moduleKey}`,
          date: dayToDate(summary.startDate, item.day),
          sort: (item.day ?? timingStartDay(item.timing)) * 10 + order,
        }))
    })
    .sort((a, b) => a.sort - b.sort)

  return {summaries, total, done, nextSteps}
}

/** Termine, Meilensteine und fällige Tasks im Zeitraum [heute, heute + days) */
export function agenda(onboardings: OnboardingFull[], progress: Record<string, string[]>, today: string, days = 7) {
  const entries: AgendaEntry[] = []
  for (const onboarding of onboardings) {
    const doneSet = new Set(progress[onboarding._id] ?? [])
    const href = (moduleKey: string) => `/onboardings/${onboarding.slug}#modul-${moduleKey}`
    for (const mod of onboarding.modules ?? []) {
      for (const block of mod.blocks ?? []) {
        const base = {onboardingTitle: onboarding.title ?? '', href: href(mod._key)}
        if (block._type === 'eventBlock') {
          const date = dayToDate(onboarding.startDate, block.day)
          if (date)
            entries.push({...base, key: `${onboarding._id}.${block._key}`, kind: 'event', title: block.title ?? 'Termin', date, time: block.startTime, location: block.location, done: false})
        } else if (block._type === 'milestoneBlock') {
          const date = dayToDate(onboarding.startDate, block.day)
          if (date)
            entries.push({...base, key: `${onboarding._id}.${block._key}`, kind: 'milestone', title: block.title ?? 'Meilenstein', date, time: null, location: null, done: doneSet.has(`${mod._key}.${block._key}`)})
        } else if (block._type === 'taskBlock') {
          const date = dayToDate(onboarding.startDate, block.dueDay)
          if (date)
            entries.push({...base, key: `${onboarding._id}.${block._key}`, kind: 'task', title: block.title ?? 'Task', date, time: null, location: null, done: doneSet.has(`${mod._key}.${block._key}`)})
        }
      }
    }
  }
  const sorted = entries.sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? ''))
  return {
    week: sorted.filter((entry) => {
      const diff = daysUntil(entry.date, today)
      return diff >= 0 && diff < days
    }),
    overdue: sorted.filter((entry) => entry.kind === 'task' && !entry.done && daysUntil(entry.date, today) < 0),
    milestones: sorted.filter((entry) => entry.kind === 'milestone'),
  }
}

const RELATION_ORDER: Record<string, number> = {buddy: 0, fuehrung: 1, fachlich: 3, support: 4}

/** Ansprechpersonen aus allen sichtbaren Onboardings, ohne Doppelte (APP-05, APP-10) */
export function contacts(onboardings: OnboardingFull[]): ContactEntry[] {
  const map = new Map<string, ContactEntry & {rank: number}>()
  const add = (person: Person | null | undefined, reason: string | null, relation: string | null, onboardingTitle: string, rank: number) => {
    if (!person?._id || !person.name) return
    const entry = map.get(person._id) ?? {person, relation: null, reasons: [], onboardings: [], rank}
    if (relation && (!entry.relation || (RELATION_ORDER[relation] ?? 9) < (RELATION_ORDER[entry.relation] ?? 9))) entry.relation = relation
    if (reason && !entry.reasons.includes(reason)) entry.reasons.push(reason)
    if (!entry.onboardings.includes(onboardingTitle)) entry.onboardings.push(onboardingTitle)
    entry.rank = Math.min(entry.rank, relation ? (RELATION_ORDER[relation] ?? 5) : rank)
    map.set(person._id, entry)
  }
  for (const onboarding of onboardings) {
    const title = onboarding.title ?? ''
    add(onboarding.contactPerson, 'Deine Ansprechperson für dieses Onboarding', null, title, 2)
    for (const mod of onboarding.modules ?? []) {
      for (const block of mod.blocks ?? []) {
        if (block._type === 'contactBlock') add(block.person, block.reason, block.relation, title, 5)
        if (block._type === 'toolIntroBlock' && block.toolName) add(block.contact, `Fragen zu ${block.toolName}`, null, title, 6)
        if (block._type === 'eventBlock' && block.title) add(block.host, `Termin: ${block.title}`, null, title, 7)
        if (block._type === 'taskBlock' && block.title) add(block.reviewer, `Bespricht deinen Task «${block.title}»`, null, title, 7)
        if (block._type === 'milestoneBlock' && block.title) add(block.checkInWith, `Gespräch zu «${block.title}»`, null, title, 7)
      }
    }
  }
  return [...map.values()]
    .sort((a, b) => a.rank - b.rank || (a.person.name ?? '').localeCompare(b.person.name ?? ''))
}

/** Links, Ressourcen, Tools und Quellen aus allen sichtbaren Onboardings, ohne Doppelte (APP-06, APP-11) */
export function resources(onboardings: OnboardingFull[]) {
  const seen = new Set<string>()
  const items: ResourceEntry[] = []
  const sources: ResourceEntry[] = []
  const push = (list: ResourceEntry[], entry: Omit<ResourceEntry, 'url'> & {url: string | null}) => {
    const url = safeUrl(entry.url)
    if (!url || seen.has(url)) return
    seen.add(url)
    list.push({...entry, url})
  }
  for (const onboarding of onboardings) {
    const title = onboarding.title ?? ''
    for (const mod of onboarding.modules ?? []) {
      for (const block of mod.blocks ?? []) {
        if (block._type === 'linkBlock') push(items, {title: block.title ?? 'Link', url: block.url, description: block.description, kind: 'link', onboardingTitle: title})
        if (block._type === 'toolIntroBlock') push(items, {title: block.toolName ?? 'Tool', url: block.url, description: block.purpose, kind: 'tool', onboardingTitle: title})
        if (block._type === 'videoBlock') push(items, {title: block.title ?? 'Video', url: block.url, description: block.description, kind: 'video', onboardingTitle: title})
        if (block._type === 'resourceListBlock')
          for (const item of block.items ?? [])
            push(items, {title: item.title ?? 'Ressource', url: item.url, description: item.description, kind: item.kind ?? 'artikel', onboardingTitle: title})
      }
    }
    for (const source of onboarding.sources ?? [])
      push(sources, {title: source.title ?? 'Quelle', url: source.url, description: null, kind: 'quelle', onboardingTitle: title})
  }
  return {items, sources}
}

export {timingLabel}
