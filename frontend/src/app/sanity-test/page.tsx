import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {getPublishedOnboardings} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {
  title: 'Sanity-Test',
  robots: {index: false, follow: false},
}

const timingLabels: Record<string, string> = {
  'vor-start': 'Vor dem Start',
  'tag-1': 'Tag 1',
  'woche-1': 'Woche 1',
  'monat-1': 'Monat 1',
  'monat-2-3': 'Monat 2–3',
}

const blockLabels: Record<string, string> = {
  textBlock: 'Text',
  checklistBlock: 'Checkliste',
  linkBlock: 'Link',
  contactBlock: 'Kontakt',
}

/**
 * Nachweis für die Sanity-Anbindung: lädt publizierte Onboardings serverseitig per GROQ.
 * Noch ohne Login, deshalb in der Produktion gesperrt. Wird mit APP-01 entfernt.
 */
export default async function SanityTestPage() {
  if (process.env.VERCEL_ENV === 'production') notFound()

  const {onboardings, loadedAt} = await getPublishedOnboardings()
  const loadedAtLabel = new Intl.DateTimeFormat('de-CH', {
    dateStyle: 'short',
    timeStyle: 'medium',
    timeZone: 'Europe/Zurich',
  }).format(new Date(loadedAt))

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-2xl px-4 py-16 sm:px-6">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
          Testseite · ohne Login · nicht in der Produktion
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Publizierte Onboardings
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {onboardings.length} aktiv · aus Sanity geladen am {loadedAtLabel}
        </p>

        {onboardings.length === 0 && (
          <p className="mt-8 rounded-lg border border-dashed border-zinc-300 p-6 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            Noch kein Onboarding publiziert.
          </p>
        )}

        <ul className="mt-8 space-y-6">
          {onboardings.map((onboarding) => (
            <li
              key={onboarding._id}
              className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <h2 className="text-xl font-semibold text-black dark:text-zinc-50">{onboarding.title}</h2>
              {onboarding.summary && (
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{onboarding.summary}</p>
              )}
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-zinc-500">Sichtbar für</dt>
                <dd className="text-zinc-800 dark:text-zinc-200">
                  {onboarding.audience === 'all' && 'Alle'}
                  {onboarding.audience === 'roles' && `Rollen: ${onboarding.roles?.join(', ')}`}
                  {onboarding.audience === 'persons' && `Personen: ${onboarding.persons?.join(', ')}`}
                </dd>
                <dt className="text-zinc-500">Ansprechperson</dt>
                <dd className="text-zinc-800 dark:text-zinc-200">{onboarding.contactPerson ?? '–'}</dd>
              </dl>

              <ol className="mt-4 space-y-3">
                {onboarding.modules?.map((module) => (
                  <li key={module._key} className="border-l-2 border-zinc-200 pl-3 dark:border-zinc-700">
                    <p className="font-medium text-black dark:text-zinc-50">
                      <span className="text-zinc-500">{timingLabels[module.timing ?? ''] ?? module.timing} · </span>
                      {module.title}
                      {module.template && (
                        <span className="ml-2 text-xs text-zinc-500">aus Vorlage «{module.template}»</span>
                      )}
                    </p>
                    <ul className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {module.blocks?.map((block) => (
                        <li key={block._key}>
                          {blockLabels[block._type] ?? block._type}: {block.label}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
