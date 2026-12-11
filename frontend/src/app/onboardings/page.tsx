import type {Metadata} from 'next'
import Link from 'next/link'
import {Suspense} from 'react'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {EmptyOnboardings, LoadingPage, UnassignedNotice} from '@/components/states'
import {IconArrowRight, IconCalendar, IconList} from '@/components/ui/icons'
import {Badge, Container, Eyebrow, PageTitle} from '@/components/ui/primitives'
import {ProgressBar} from '@/components/ui/progress'
import {getViewer} from '@/lib/auth/viewer'
import {summarize} from '@/lib/dashboard'
import {formatDate, plural, todayInZurich} from '@/lib/format'
import {getMyProgress} from '@/lib/progress/store'
import {getMyOnboardingsFull} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {title: 'Meine Onboardings'}

/** «Meine Onboardings» (APP-03): Liste mit Titel, Kurzbeschreibung, Start und Fortschritt. */
export default function OnboardingsPage() {
  return (
    <Suspense fallback={<LoadingPage variant="list" />}>
      <OnboardingList />
    </Suspense>
  )
}

async function OnboardingList() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />
  const [onboardings, progress] = await Promise.all([getMyOnboardingsFull(), getMyProgress()])
  const {summaries} = summarize(onboardings ?? [], progress, todayInZurich())

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <Container className="pt-10 sm:pt-16">
          <Eyebrow icon={<IconList size={16} />}>Onboardings</Eyebrow>
          <div className="mt-3">
            <PageTitle
              title="Meine Onboardings"
              sub={summaries.length ? `${plural(summaries.length, 'Plan', 'Pläne')} für deinen Start.` : undefined}
            />
          </div>

          {summaries.length === 0 ? (
            <div className="mt-10">
              <EmptyOnboardings />
            </div>
          ) : (
            <ul className="mt-10 grid gap-4">
              {summaries.map((summary) => (
                <li key={summary.id}>
                  <Link
                    href={`/onboardings/${summary.slug}`}
                    prefetch={true}
                    className="nv-transition group grid gap-6 rounded-[var(--radius-panel)] border border-line bg-white p-6 hover:border-ink hover:shadow-[var(--shadow-float)] sm:p-8 md:grid-cols-[1fr_280px] md:items-center"
                  >
                    <span>
                      <span className="flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
                        <IconCalendar size={16} />
                        {summary.startDate ? `Start am ${formatDate(summary.startDate)}` : 'Für alle bei Nordvik'}
                        <Badge>{plural(summary.moduleCount, 'Modul', 'Module')}</Badge>
                      </span>
                      <span className="font-display mt-3 block text-[1.75rem] text-ink sm:text-[2rem]">{summary.title}</span>
                      {summary.summary && <span className="mt-2 block max-w-2xl text-ink-muted">{summary.summary}</span>}
                    </span>
                    <span className="block">
                      <ProgressBar done={summary.done} total={summary.total} label={`Fortschritt ${summary.title}`} />
                      <span className="mt-4 inline-flex items-center gap-1.5 font-medium text-ink">
                        Öffnen <IconArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </PageShell>
      <AppFooter />
    </>
  )
}
