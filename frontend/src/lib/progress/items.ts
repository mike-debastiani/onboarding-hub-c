/**
 * Abhakbare Einheiten eines Onboardings (APP-13, APP-09, ENT-26).
 * Reine Funktionen ohne Server- oder Browser-Abhängigkeit, auf beiden Seiten nutzbar.
 *
 * ID-Schema (kurz, weil Clerk-Metadaten auf 8 KB begrenzt sind):
 *   Checkliste: `<modulKey>.<blockKey>.<hash(Aufgabentext)>`
 *   Task, Quiz, Meilenstein: `<modulKey>.<blockKey>`
 * Der Hash über den Text hält den Stand stabil, wenn Aufgaben umsortiert werden.
 */

export type TrackKind = 'checklist' | 'task' | 'quiz' | 'milestone'

export type TrackItem = {
  id: string
  kind: TrackKind
  label: string
  moduleKey: string
  moduleTitle: string
  timing: string | null
  /** Tag im Onboarding (1 = Starttag), falls bekannt */
  day: number | null
}

type BlockLike = {
  _key: string
  _type: string
  title?: string | null
  items?: unknown
  day?: number | null
  dueDay?: number | null
}

type ModuleLike = {
  _key: string
  title: string | null
  timing: string | null
  blocks: BlockLike[] | null
}

/** Startzeitpunkt pro Abschnitt, damit «nächste Schritte» sinnvoll sortiert sind. */
const TIMING_DAY: Record<string, number> = {
  'vor-start': 0,
  'tag-1': 1,
  'woche-1': 2,
  'monat-1': 8,
  'monat-2-3': 31,
}

export function timingStartDay(timing: string | null): number {
  return timing && timing in TIMING_DAY ? TIMING_DAY[timing] : 99
}

/** Kurzer, stabiler Hash (djb2, Basis 36) */
export function shortHash(text: string): string {
  let hash = 5381
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0
  return (hash >>> 0).toString(36).slice(0, 6)
}

export function checklistItemId(moduleKey: string, blockKey: string, text: string) {
  return `${moduleKey}.${blockKey}.${shortHash(text)}`
}

export function blockItemId(moduleKey: string, blockKey: string) {
  return `${moduleKey}.${blockKey}`
}

/** Alle abhakbaren Einheiten eines Onboardings in Reihenfolge des Plans */
export function trackItems(modules: ModuleLike[] | null | undefined): TrackItem[] {
  const result: TrackItem[] = []
  for (const mod of modules ?? []) {
    const base = {moduleKey: mod._key, moduleTitle: mod.title ?? '', timing: mod.timing}
    for (const block of mod.blocks ?? []) {
      switch (block._type) {
        case 'checklistBlock': {
          const items = Array.isArray(block.items) ? (block.items as unknown[]) : []
          for (const item of items) {
            if (typeof item !== 'string' || !item) continue
            result.push({
              ...base,
              id: checklistItemId(mod._key, block._key, item),
              kind: 'checklist',
              label: item,
              day: null,
            })
          }
          break
        }
        case 'taskBlock':
          result.push({...base, id: blockItemId(mod._key, block._key), kind: 'task', label: block.title ?? 'Task', day: block.dueDay ?? null})
          break
        case 'quizBlock':
          result.push({...base, id: blockItemId(mod._key, block._key), kind: 'quiz', label: block.title ?? 'Quiz', day: null})
          break
        case 'milestoneBlock':
          result.push({...base, id: blockItemId(mod._key, block._key), kind: 'milestone', label: block.title ?? 'Meilenstein', day: block.day ?? null})
          break
      }
    }
  }
  return result
}

export const ITEM_ID_PATTERN = /^[A-Za-z0-9_-]{1,40}\.[A-Za-z0-9_-]{1,40}(\.[a-z0-9]{1,8})?$/

export function countDone(items: TrackItem[], done: ReadonlySet<string>) {
  return items.reduce((sum, item) => sum + (done.has(item.id) ? 1 : 0), 0)
}

export const KIND_LABEL: Record<TrackKind, string> = {
  checklist: 'Aufgabe',
  task: 'Task',
  quiz: 'Quiz',
  milestone: 'Meilenstein',
}
