import 'server-only'

import {CAN_VIEW_ONBOARDING_QUERY} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/server-client'
import type {CAN_VIEW_ONBOARDING_QUERY_RESULT} from '@/sanity/types'
import {normalizeEmail} from './email'

/**
 * Vorprüfung für /onboardings/[slug] im Proxy. Mit Cache Components geht die Seitenhülle
 * sofort mit Status 200 raus, ein notFound() in der Seite ändert den Status nicht mehr.
 * Nur diese Prüfung vor dem Rendern liefert echten HTTP-Status 404 (SEC-02, ENT-24).
 * Die Seite selbst prüft danach trotzdem erneut (Defense in Depth).
 */
export async function canViewOnboarding(email: string, slug: string): Promise<boolean> {
  const allowed = await sanityFetch<CAN_VIEW_ONBOARDING_QUERY_RESULT>(CAN_VIEW_ONBOARDING_QUERY, {
    email: normalizeEmail(email),
    slug,
  })
  return allowed === true
}
