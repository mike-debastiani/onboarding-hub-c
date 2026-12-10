import {cacheLife, cacheTag} from 'next/cache'
import {PUBLISHED_ONBOARDINGS_QUERY} from './queries'
import {sanityFetch} from './server-client'
import type {PUBLISHED_ONBOARDINGS_QUERY_RESULT} from '../types'

/** Tag, den der Webhook /api/revalidate nach einem Publish ungültig macht (CMS-05). */
export const ONBOARDING_CACHE_TAG = 'onboarding'

export async function getPublishedOnboardings() {
  'use cache'
  cacheTag(ONBOARDING_CACHE_TAG)
  // Fallback, falls ein Webhook verloren geht: spätestens nach einer Stunde neu laden.
  cacheLife('hours')
  const onboardings = await sanityFetch<PUBLISHED_ONBOARDINGS_QUERY_RESULT>(PUBLISHED_ONBOARDINGS_QUERY)
  // Zeitpunkt der Abfrage. Zeigt beim Testen, ob der Cache nach einem Publish erneuert wurde.
  return {onboardings, loadedAt: new Date().toISOString()}
}
