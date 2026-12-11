import 'server-only'

import {getClerkUser} from '@/lib/auth/viewer'

/**
 * Fortschritt pro Person in Clerk `privateMetadata` (ENT-26, APP-09, PRI-01).
 * - Nur serverseitig lesbar und schreibbar, nie im Session-Token oder im Browser.
 * - Gespeichert werden nur Onboarding-IDs und abgehakte Item-IDs, keine Texte, Zeitstempel
 *   oder Quiz-Antworten. Wird das Clerk-Konto gelöscht, ist auch der Fortschritt weg.
 */

export const PROGRESS_KEY = 'onboardingProgress'
/** Clerk erlaubt 8 KB Metadaten. So bleibt genug Reserve. */
export const MAX_ITEMS_PER_ONBOARDING = 200

export type ProgressMap = Record<string, string[]>

export function parseProgress(privateMetadata: unknown): ProgressMap {
  const raw = (privateMetadata as Record<string, unknown> | null | undefined)?.[PROGRESS_KEY]
  if (!raw || typeof raw !== 'object') return {}
  const result: ProgressMap = {}
  for (const [onboardingId, ids] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(ids)) result[onboardingId] = ids.filter((id): id is string => typeof id === 'string')
  }
  return result
}

/** Fortschritt der angemeldeten Person (pro Request einmal geladen). */
export async function getMyProgress(): Promise<ProgressMap> {
  const user = await getClerkUser()
  return user ? parseProgress(user.privateMetadata) : {}
}
