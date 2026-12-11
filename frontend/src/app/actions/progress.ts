'use server'

import {auth, clerkClient} from '@clerk/nextjs/server'
import {getViewer} from '@/lib/auth/viewer'
import {ITEM_ID_PATTERN, trackItems} from '@/lib/progress/items'
import {MAX_ITEMS_PER_ONBOARDING, parseProgress, PROGRESS_KEY} from '@/lib/progress/store'
import {createRateLimiter} from '@/lib/rate-limit'
import {getMyOnboardingsFull} from '@/sanity/lib/onboardings'

export type ProgressResult = {ok: true} | {ok: false; message: string}

// Schutz der Clerk-API vor Dauerklicks oder Skripten (SEC-07), pro Instanz
const isAllowed = createRateLimiter({limit: 60, windowMs: 60_000})

const FAILED: ProgressResult = {
  ok: false,
  message: 'Der Stand konnte nicht gespeichert werden. Bitte versuche es gleich noch einmal.',
}

/**
 * Hakt eine Einheit ab oder setzt sie zurück (APP-13, APP-09).
 * Prüft serverseitig: Session, Person zugeordnet, Onboarding für diese Person sichtbar,
 * Item gehört zu diesem Onboarding. Identität kommt nie vom Client (ENT-26).
 */
export async function setItemDone(onboardingId: string, itemId: string, done: boolean): Promise<ProgressResult> {
  if (typeof onboardingId !== 'string' || typeof itemId !== 'string' || typeof done !== 'boolean') return FAILED
  if (onboardingId.length > 100 || !ITEM_ID_PATTERN.test(itemId)) return FAILED

  const {userId} = await auth()
  if (!userId) return FAILED
  if (!isAllowed(userId)) return {ok: false, message: 'Zu viele Änderungen in kurzer Zeit. Warte einen Moment.'}

  const viewer = await getViewer()
  if (viewer.status !== 'assigned') return FAILED

  // Sichtbarkeit mit demselben GROQ-Filter wie die Seiten (ENT-20)
  const onboardings = (await getMyOnboardingsFull()) ?? []
  const onboarding = onboardings.find((candidate) => candidate._id === onboardingId)
  if (!onboarding) return FAILED
  const validIds = new Set(trackItems(onboarding.modules).map((item) => item.id))
  if (!validIds.has(itemId)) return FAILED

  try {
    const client = await clerkClient()
    // Frisch lesen statt aus der Session, damit parallele Geräte sich nicht überschreiben
    const user = await client.users.getUser(userId)
    const current = parseProgress(user.privateMetadata)[onboardingId] ?? []
    // Nur noch gültige IDs behalten: entfernte Aufgaben verschwinden so automatisch
    const next = new Set(current.filter((id) => validIds.has(id)))
    if (done) next.add(itemId)
    else next.delete(itemId)

    await client.users.updateUserMetadata(userId, {
      privateMetadata: {[PROGRESS_KEY]: {[onboardingId]: [...next].slice(0, MAX_ITEMS_PER_ONBOARDING)}},
    })
    return {ok: true}
  } catch (error) {
    // Ohne Details ins Log, damit keine Personendaten auftauchen (REL-01)
    console.error('Fortschritt speichern fehlgeschlagen', (error as {status?: number})?.status ?? '')
    return FAILED
  }
}

/** Löscht den gesamten gespeicherten Fortschritt der angemeldeten Person (Profil, PRI-01). */
export async function resetMyProgress(): Promise<ProgressResult> {
  const {userId} = await auth()
  if (!userId) return FAILED
  if (!isAllowed(userId)) return {ok: false, message: 'Zu viele Änderungen in kurzer Zeit. Warte einen Moment.'}
  try {
    const client = await clerkClient()
    // null entfernt den Schlüssel beim Deep Merge vollständig
    await client.users.updateUserMetadata(userId, {privateMetadata: {[PROGRESS_KEY]: null}})
    return {ok: true}
  } catch (error) {
    console.error('Fortschritt löschen fehlgeschlagen', (error as {status?: number})?.status ?? '')
    return FAILED
  }
}
