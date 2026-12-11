import type {Metadata} from 'next'
import {Suspense} from 'react'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {EmptyOnboardings, LoadingPage, UnassignedNotice} from '@/components/states'
import {IconBook, IconDoc, IconExternal, IconPlay, IconTarget, IconTool} from '@/components/ui/icons'
import {Badge, Container, Eyebrow, PageTitle, SectionTitle} from '@/components/ui/primitives'
import {getViewer} from '@/lib/auth/viewer'
import {resources, type ResourceEntry} from '@/lib/dashboard'
import {getMyOnboardingsFull} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {title: 'Ressourcen'}

const KIND: Record<string, string> = {
  link: 'Link',
  tool: 'Tool',
  video: 'Video',
  artikel: 'Artikel',
  dokument: 'Dokument',
  kurs: 'Kurs',
  quelle: 'Wissensbasis',
}

/** Ressourcen und Wissen (APP-11): alle Links, Tools und Quellen aus den sichtbaren Onboardings. */
export default function ResourcesPage() {
  return (
    <Suspense fallback={<LoadingPage variant="list" />}>
      <Resources />
    </Suspense>
  )
}

async function Resources() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />
  const onboardings = (await getMyOnboardingsFull()) ?? []
  const {items, sources} = resources(onboardings)

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <Container className="pt-10 sm:pt-16">
          <Eyebrow icon={<IconBook size={16} />}>Ressourcen</Eyebrow>
          <div className="mt-3">
            <PageTitle title="Alles zum Nachschlagen." sub="Tools, Links und Artikel aus deinen Onboardings." />
          </div>

          {onboardings.length === 0 ? (
            <div className="mt-10">
              <EmptyOnboardings />
            </div>
          ) : (
            <>
              <section aria-labelledby="tools-links" className="mt-12">
                <SectionTitle id="tools-links">Tools und Links</SectionTitle>
                {items.length === 0 ? (
                  <p className="mt-4 text-ink-muted">Noch keine Links hinterlegt.</p>
                ) : (
                  <ResourceGrid entries={items} />
                )}
              </section>
              {sources.length > 0 && (
                <section aria-labelledby="wissensbasis" className="mt-14 rounded-[var(--radius-section)] bg-surface p-6 sm:p-10">
                  <SectionTitle id="wissensbasis">Aus der Wissensbasis</SectionTitle>
                  <p className="mt-2 max-w-2xl text-ink-muted">
                    Auf diesen Artikeln beruhen deine Onboardings. Für Fragen dazu gibt es den Onboarding-Assistenten in Claude.
                  </p>
                  <ResourceGrid entries={sources} />
                </section>
              )}
            </>
          )}
        </Container>
      </PageShell>
      <AppFooter />
    </>
  )
}

function ResourceGrid({entries}: {entries: ResourceEntry[]}) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((entry) => (
        <li key={entry.url}>
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="nv-transition group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-5 hover:border-ink hover:shadow-[var(--shadow-float)]"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-surface text-ink">
                <KindIcon kind={entry.kind} />
              </span>
              <Badge>{KIND[entry.kind] ?? 'Link'}</Badge>
            </span>
            <span className="mt-4 flex items-start gap-1.5 font-medium text-ink">
              {entry.title}
              <IconExternal size={14} className="mt-1 shrink-0 text-ink-subtle group-hover:text-ink" />
              <span className="sr-only">(öffnet in neuem Tab)</span>
            </span>
            {entry.description && <span className="mt-1 text-sm text-ink-muted">{entry.description}</span>}
            <span className="mt-auto pt-4 text-xs text-ink-subtle">aus «{entry.onboardingTitle}»</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function KindIcon({kind}: {kind: string}) {
  if (kind === 'tool') return <IconTool />
  if (kind === 'video') return <IconPlay />
  if (kind === 'kurs') return <IconTarget />
  if (kind === 'dokument') return <IconDoc />
  return <IconBook />
}
