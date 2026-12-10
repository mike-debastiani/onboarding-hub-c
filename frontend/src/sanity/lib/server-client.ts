import 'server-only'

import {apiVersion} from '@onboarding-hub/studio/env'
import {createClient, type QueryParams} from 'next-sanity'
import {dataset, projectId} from '../env'

/**
 * Sanity-Client nur für den Server (SEC-05, SEC-09).
 * «server-only» lässt den Build abbrechen, sobald diese Datei in Client-Code
 * importiert wird. So kann der Read-Token nie im Browser-Bundle landen.
 */
const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Kein CDN: Nach einem Publish soll die nächste Abfrage den neuen Stand sehen.
  useCdn: false,
  // Nur publizierte Inhalte. Drafts des Agenten erscheinen nie in der Webapp.
  perspective: 'published',
})

/** Führt eine GROQ-Abfrage mit dem Read-Token aus. Der Token wird erst hier gelesen. */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  const token = process.env.SANITY_API_READ_TOKEN
  if (!token) {
    throw new Error('SANITY_API_READ_TOKEN fehlt. Siehe frontend/.env.example.')
  }
  return client.withConfig({token}).fetch<T>(query, params)
}
