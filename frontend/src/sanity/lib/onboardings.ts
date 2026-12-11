import 'server-only'

import {cacheLife, cacheTag} from 'next/cache'
import {getViewer} from '@/lib/auth/viewer'
import {
  VISIBLE_ONBOARDING_BY_SLUG_QUERY,
  VISIBLE_ONBOARDINGS_FULL_QUERY,
  VISIBLE_ONBOARDINGS_QUERY,
} from './queries'
import {sanityFetch} from './server-client'
import type {
  VISIBLE_ONBOARDING_BY_SLUG_QUERY_RESULT,
  VISIBLE_ONBOARDINGS_FULL_QUERY_RESULT,
  VISIBLE_ONBOARDINGS_QUERY_RESULT,
} from '../types'

/** Tag, den der Webhook /api/revalidate nach einem Publish ungültig macht (CMS-05). */
export const ONBOARDING_CACHE_TAG = 'onboarding'

export type OnboardingFull = VISIBLE_ONBOARDINGS_FULL_QUERY_RESULT[number]
export type OnboardingDetail = NonNullable<VISIBLE_ONBOARDING_BY_SLUG_QUERY_RESULT>

/*
 * Die gecachten Funktionen sind bewusst nicht exportiert: Person und Rolle kommen nur
 * aus getViewer(). Der Cache-Schlüssel enthält personId und roleId (Sanity-IDs, keine
 * Personendaten), darum teilen sich zwei Personen nie einen Eintrag (SEC-02, ENT-20).
 */
async function fetchVisibleOnboardings(personId: string, roleId: string) {
  'use cache'
  cacheTag(ONBOARDING_CACHE_TAG)
  // Fallback, falls ein Webhook verloren geht (ENT-09)
  cacheLife('hours')
  return sanityFetch<VISIBLE_ONBOARDINGS_QUERY_RESULT>(VISIBLE_ONBOARDINGS_QUERY, {personId, roleId})
}

async function fetchVisibleOnboardingsFull(personId: string, roleId: string) {
  'use cache'
  cacheTag(ONBOARDING_CACHE_TAG)
  cacheLife('hours')
  return sanityFetch<VISIBLE_ONBOARDINGS_FULL_QUERY_RESULT>(VISIBLE_ONBOARDINGS_FULL_QUERY, {personId, roleId})
}

async function fetchVisibleOnboarding(personId: string, roleId: string, slug: string) {
  'use cache'
  cacheTag(ONBOARDING_CACHE_TAG)
  cacheLife('hours')
  return sanityFetch<VISIBLE_ONBOARDING_BY_SLUG_QUERY_RESULT>(VISIBLE_ONBOARDING_BY_SLUG_QUERY, {
    personId,
    roleId,
    slug,
  })
}

/** Onboardings, die die angemeldete Person sehen darf (APP-03). */
export async function getMyOnboardings() {
  const result = await getViewer()
  if (result.status !== 'assigned') return null
  return fetchVisibleOnboardings(result.viewer.personId, result.viewer.roleId)
}

/** Sichtbare Onboardings mit allen Modulen und Blöcken (Dashboard, Team, Ressourcen). */
export async function getMyOnboardingsFull() {
  const result = await getViewer()
  if (result.status !== 'assigned') return null
  return fetchVisibleOnboardingsFull(result.viewer.personId, result.viewer.roleId)
}

/** Ein Onboarding, nur wenn die angemeldete Person es sehen darf, sonst null (APP-04, SEC-02). */
export async function getMyOnboarding(slug: string) {
  const result = await getViewer()
  if (result.status !== 'assigned') return null
  return fetchVisibleOnboarding(result.viewer.personId, result.viewer.roleId, slug)
}
