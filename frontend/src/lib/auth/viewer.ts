import 'server-only'

import {auth, currentUser} from '@clerk/nextjs/server'
import {redirect} from 'next/navigation'
import {cache} from 'react'
import {PERSON_BY_EMAIL_QUERY} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/server-client'
import type {PERSON_BY_EMAIL_QUERY_RESULT} from '@/sanity/types'

/** Angemeldete Person, wie sie in Sanity steht. Nur IDs und Anzeigenamen, keine E-Mail. */
export type Viewer = {
  personId: string
  name: string
  roleId: string
  roleName: string | null
}

export type ViewerResult = {status: 'assigned'; viewer: Viewer} | {status: 'unassigned'}

/**
 * Clerk-Testadressen (nur Development-Instanz) tragen den Zusatz «+clerk_test»,
 * damit Clerk den festen Code 424242 akzeptiert. Für die Zuordnung zählt die Adresse ohne Zusatz.
 * In einer Production-Instanz (pk_live_) wird nichts entfernt.
 */
const isClerkDevInstance = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith('pk_test_') ?? false

export function normalizeEmail(email: string): string {
  const lower = email.trim().toLowerCase()
  return isClerkDevInstance ? lower.replace(/\+clerk_test(?=@)/, '') : lower
}

/**
 * Data Access Layer (SEC-02): ordnet die Session über die verifizierte Haupt-E-Mail
 * einer Person in Sanity zu. Ohne Session → /sign-in.
 * Pro Request einmal ausgeführt (React cache), nie über Personen hinweg geteilt.
 */
export const getViewer = cache(async (): Promise<ViewerResult> => {
  const {userId} = await auth()
  if (!userId) redirect('/sign-in')

  const user = await currentUser()
  if (!user) redirect('/sign-in')

  const primary = user.emailAddresses.find((address) => address.id === user.primaryEmailAddressId)
  if (!primary || primary.verification?.status !== 'verified') return {status: 'unassigned'}

  const person = await sanityFetch<PERSON_BY_EMAIL_QUERY_RESULT>(PERSON_BY_EMAIL_QUERY, {
    email: normalizeEmail(primary.emailAddress),
  })
  if (!person?.roleId) return {status: 'unassigned'}

  return {
    status: 'assigned',
    viewer: {personId: person._id, name: person.name ?? '', roleId: person.roleId, roleName: person.roleName},
  }
})
