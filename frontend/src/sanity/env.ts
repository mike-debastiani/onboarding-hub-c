/**
 * Öffentliche Sanity-Einstellungen (nicht geheim, dürfen im Browser landen).
 * Geheime Werte wie SANITY_API_READ_TOKEN stehen nur in src/sanity/lib/server-client.ts.
 */

function required(value: string | undefined, name: string): string {
  if (!value) throw new Error(`Umgebungsvariable ${name} fehlt. Siehe frontend/.env.example.`)
  return value
}

// Next.js ersetzt NEXT_PUBLIC_-Variablen nur bei direktem Zugriff, deshalb hier ausgeschrieben.
export const projectId = required(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, 'NEXT_PUBLIC_SANITY_PROJECT_ID')
export const dataset = required(process.env.NEXT_PUBLIC_SANITY_DATASET, 'NEXT_PUBLIC_SANITY_DATASET')
