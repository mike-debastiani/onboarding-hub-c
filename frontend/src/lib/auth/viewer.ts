import 'server-only'

import {auth, currentUser} from '@clerk/nextjs/server'
import {redirect} from 'next/navigation'
import {cache} from 'react'
import {PERSON_BY_EMAIL_QUERY} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/server-client'
import type {PERSON_BY_EMAIL_QUERY_RESULT} from '@/sanity/types'
import {normalizeEmail} from './email'

/** Angemeldete Person, wie sie in Sanity steht. Nur IDs und Anzeigenamen, keine E-Mail. */
export type Viewer = {
  personId: string
  name: string
  roleId: string
  roleName: string | null
}

export type ViewerResult = {status: 'assigned'; viewer: Viewer} | {status: 'unassigned'}

/** Clerk-Benutzer, pro Request höchstens einmal geladen (Viewer und Fortschritt teilen ihn). */
export const getClerkUser = cache(async () => currentUser())

/**
 * Data Access Layer (SEC-02): ordnet die Session über die verifizierte Haupt-E-Mail
 * einer Person in Sanity zu. Ohne Session → /sign-in.
 * Pro Request einmal ausgeführt (React cache), nie über Personen hinweg geteilt.
 */
export const getViewer = cache(async (): Promise<ViewerResult> => {
  const {userId} = await auth()
  if (!userId) redirect('/sign-in')

  const user = await getClerkUser()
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
