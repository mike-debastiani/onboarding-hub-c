import 'server-only'

import {apiVersion} from '@onboarding-hub/studio/env'
import {createClient, type QueryParams} from 'next-sanity'
import {dataset, projectId} from '../env'

/**
 * Sanity-Client nur für den Server (SEC-05, SEC-09).
 * «server-only» lässt den Build abbrechen, sobald diese Datei in Client-Code
 * importiert wird. So kann der Read-Token nie im Browser-Bundle landen.
 */
/**
 * Lokale Draft-Vorschau (ENT-28): Nur mit `next dev` (NODE_ENV=development), ausserhalb von
 * Vercel und mit SANITY_LOCAL_DRAFTS=1 zeigt die Webapp auch Drafts. Ein Build läuft immer mit
 * NODE_ENV=production, darum kann die Vorschau in Production und Previews nie aktiv sein.
 */
export const localDraftPreview =
  process.env.NODE_ENV === 'development' && !process.env.VERCEL && process.env.SANITY_LOCAL_DRAFTS === '1'

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Kein CDN: Nach einem Publish soll die nächste Abfrage den neuen Stand sehen.
  useCdn: false,
  // Nur publizierte Inhalte. Drafts des Agenten erscheinen nie in der Webapp (ausser lokal, siehe oben).
  perspective: localDraftPreview ? 'drafts' : 'published',
})

/** Führt eine GROQ-Abfrage mit dem Read-Token aus. Der Token wird erst hier gelesen. */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  const token = process.env.SANITY_API_READ_TOKEN
  if (!token) {
    throw new Error('SANITY_API_READ_TOKEN fehlt. Siehe frontend/.env.example.')
  }
  try {
    return await client.withConfig({token}).fetch<T>(query, params)
  } catch (error) {
    // Der Sanity-Client hängt die Anfrage-URL samt Parametern (z. B. E-Mail) an den Fehler.
    // Weiter geht nur der Statuscode, damit keine Personendaten ins Log gelangen (REL-01, PRI).
    const status = (error as {statusCode?: number})?.statusCode
    throw new SanityFetchError(status)
  }
}

/** Bereinigter Fehler ohne URL, Parameter oder Token */
export class SanityFetchError extends Error {
  constructor(readonly statusCode: number | undefined) {
    super(`Sanity-Abfrage fehlgeschlagen${statusCode ? ` (HTTP ${statusCode})` : ''}`)
    this.name = 'SanityFetchError'
  }
}
