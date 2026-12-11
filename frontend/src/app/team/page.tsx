import type {Metadata} from 'next'
import {Suspense} from 'react'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {EmptyOnboardings, LoadingPage, UnassignedNotice} from '@/components/states'
import {IconMail, IconUsers} from '@/components/ui/icons'
import {Avatar, Badge, Container, Eyebrow, PageTitle} from '@/components/ui/primitives'
import {getViewer} from '@/lib/auth/viewer'
import {contacts} from '@/lib/dashboard'
import {getMyOnboardingsFull} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {title: 'Ansprechpersonen'}

const RELATION: Record<string, string> = {
  buddy: 'Dein Buddy',
  fuehrung: 'Führungskraft',
  fachlich: 'Fachliche Ansprechperson',
  support: 'Support',
}

/**
 * Ansprechpersonen (APP-10): alle Personen aus den für dich sichtbaren Onboardings,
 * mit dem Grund, wofür du sie ansprichst. Keine Personensuche über alle Mitarbeitenden.
 */
export default function TeamPage() {
  return (
    <Suspense fallback={<LoadingPage variant="list" />}>
      <Team />
    </Suspense>
  )
}

async function Team() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />
  const onboardings = (await getMyOnboardingsFull()) ?? []
  const people = contacts(onboardings)

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <Container className="pt-10 sm:pt-16">
          <Eyebrow icon={<IconUsers size={16} />}>Ansprechpersonen</Eyebrow>
          <div className="mt-3">
            <PageTitle title="Für dich da." sub="Wen du wofür fragen kannst." />
          </div>
          {onboardings.length === 0 ? (
            <div className="mt-10">
              <EmptyOnboardings />
            </div>
          ) : people.length === 0 ? (
            <p className="mt-10 text-ink-muted">In deinen Onboardings sind noch keine Ansprechpersonen hinterlegt.</p>
          ) : (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {people.map((entry) => (
                <li key={entry.person._id}>
                  <article className="flex h-full flex-col rounded-[var(--radius-panel)] border border-line bg-white p-6">
                    <div className="flex items-center gap-4">
                      <Avatar name={entry.person.name} size="lg" />
                      <div className="min-w-0">
                        <h2 className="text-lg font-medium text-ink">{entry.person.name}</h2>
                        <p className="text-sm text-ink-muted">{entry.person.roleName}</p>
                      </div>
                    </div>
                    {entry.relation && (
                      <p className="mt-4">
                        <Badge tone="accent">{RELATION[entry.relation] ?? entry.relation}</Badge>
                      </p>
                    )}
                    <h3 className="mt-4 text-sm font-medium text-ink">Sprich {entry.person.name?.split(' ')[0]} an bei</h3>
                    <ul className="mt-2 grid gap-1.5 text-sm text-ink-muted">
                      {entry.reasons.slice(0, 4).map((reason) => (
                        <li key={reason} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-line-strong" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      {entry.person.email && (
                        <a
                          href={`mailto:${entry.person.email}`}
                          className="nv-transition inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-ink"
                        >
                          <IconMail size={16} /> E-Mail schreiben
                          <span className="sr-only"> an {entry.person.name}</span>
                        </a>
                      )}
                    </div>
                  </article>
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
