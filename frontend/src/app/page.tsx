import type {Metadata} from 'next'
import Link from 'next/link'
import {Suspense} from 'react'
import {AppHeader, PageShell} from '@/components/app-header'
import {LoadingList, UnassignedNotice} from '@/components/states'
import {getViewer} from '@/lib/auth/viewer'
import {formatDate} from '@/lib/format'
import {getMyOnboardings} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {title: 'Meine Onboardings'}

/** «Meine Onboardings» (APP-03, Flow 3) */
export default function HomePage() {
  return (
    <Suspense fallback={<LoadingList />}>
      <MyOnboardings />
    </Suspense>
  )
}

async function MyOnboardings() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />

  const onboardings = (await getMyOnboardings()) ?? []
  const firstName = result.viewer.name.split(' ')[0]

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">Hallo {firstName}</h1>
        <p className="mt-1 text-zinc-600">
          {onboardings.length === 1
            ? 'Hier ist dein Onboarding.'
            : onboardings.length > 1
              ? `Für dich sind ${onboardings.length} Onboardings freigegeben.`
              : null}
        </p>

        {onboardings.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-zinc-300 p-6 text-zinc-700">
            <h2 className="font-semibold text-zinc-900">Noch kein Onboarding für dich freigegeben</h2>
            <p className="mt-1">
              Sobald deine Führungskraft dein Onboarding freigibt, erscheint es hier. Bei Fragen wende dich an deine
              Führungskraft.
            </p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {onboardings.map((onboarding) => {
              const start = formatDate(onboarding.startDate)
              return (
                <li key={onboarding._id}>
                  <Link
                    href={`/onboardings/${onboarding.slug}`}
                    prefetch={true}
                    className="block rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <h2 className="text-lg font-semibold text-zinc-900">{onboarding.title}</h2>
                    {onboarding.summary && <p className="mt-1 text-zinc-600">{onboarding.summary}</p>}
                    <p className="mt-3 text-sm text-zinc-500">
                      {start ? `Start am ${start}` : 'Startdatum folgt'}
                      {onboarding.moduleCount ? ` · ${onboarding.moduleCount} ${onboarding.moduleCount === 1 ? 'Modul' : 'Module'}` : ''}
                    </p>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </PageShell>
    </>
  )
}
