import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {BlockView, PersonLine} from '@/components/blocks/block-view'
import {LiveProgress, ProgressProvider} from '@/components/progress-context'
import {UnassignedNotice} from '@/components/states'
import {IconArrowLeft, IconBook, IconCalendar, IconExternal} from '@/components/ui/icons'
import {Container, Eyebrow} from '@/components/ui/primitives'
import {getViewer} from '@/lib/auth/viewer'
import {currentDay, formatDate, plural, safeUrl, TIMINGS, todayInZurich} from '@/lib/format'
import {trackItems} from '@/lib/progress/items'
import {getMyProgress} from '@/lib/progress/store'
import {getMyOnboarding, type OnboardingDetail} from '@/sanity/lib/onboardings'

// Titel bewusst generisch: Der Titel eines fremden Onboardings darf nicht über Metadaten durchsickern.
export const metadata: Metadata = {title: 'Onboarding'}

type Module = NonNullable<OnboardingDetail['modules']>[number]

/*
 * Den HTTP-Status 404 für fremde Onboardings setzt src/proxy.ts vor dem Rendern (ENT-24).
 * Diese Seite prüft die Berechtigung trotzdem erneut und zeigt sonst die 404-Ansicht.
 * Blockierend, damit die Seite nicht mit einem leeren Ladezustand startet.
 */
export const instant = false

/** Detail nach Zeitabschnitten (APP-04) mit Ansprechpersonen (APP-05), Quellen (APP-06) und Fortschritt (APP-13). */
export default async function OnboardingPage({params}: PageProps<'/onboardings/[slug]'>) {
  const {slug} = await params
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />

  // Berechtigung wird in der Abfrage erneut geprüft (SEC-02). Fremd oder unbekannt → 404 ohne Inhalt.
  const [onboarding, progress] = await Promise.all([getMyOnboarding(slug), getMyProgress()])
  if (!onboarding) notFound()

  const modules = onboarding.modules ?? []
  const items = trackItems(modules)
  const validIds = new Set(items.map((item) => item.id))
  const initialDone = (progress[onboarding._id] ?? []).filter((id) => validIds.has(id))
  const today = todayInZurich()
  const day = currentDay(onboarding.startDate, today)

  const sections: {value: string; label: string; modules: Module[]}[] = TIMINGS.map((timing) => ({
    ...timing,
    modules: modules.filter((module) => module.timing === timing.value),
  })).filter((section) => section.modules.length > 0)
  const withoutTiming = modules.filter((m) => !TIMINGS.some((t) => t.value === m.timing))
  if (withoutTiming.length > 0) sections.push({value: 'weitere', label: 'Weitere Module', modules: withoutTiming})

  const sources = (onboarding.sources ?? []).filter((source) => safeUrl(source.url))

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <ProgressProvider onboardingId={onboarding._id} initialDone={initialDone}>
          <Container className="pt-4 sm:pt-6">
            <section aria-labelledby="titel" className="rounded-[var(--radius-section)] nv-gradient p-6 sm:p-10 lg:p-14">
              <Link href="/onboardings" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink">
                <IconArrowLeft size={16} /> Meine Onboardings
              </Link>
              <div className="mt-4 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
                <div>
                  <Eyebrow icon={<IconCalendar size={16} />}>
                    {onboarding.startDate ? `Start am ${formatDate(onboarding.startDate)}` : 'Für alle bei Nordvik'}
                    {day !== null && day >= 1 ? ` · heute Tag ${day}` : ''}
                  </Eyebrow>
                  <h1 id="titel" className="font-display mt-3 text-[2.25rem] text-ink sm:text-[3.25rem]">
                    {onboarding.title}
                  </h1>
                  {onboarding.summary && <p className="mt-4 max-w-2xl text-lg text-ink-muted">{onboarding.summary}</p>}
                </div>
                <div className="rounded-[var(--radius-panel)] bg-white/80 p-5 shadow-[var(--shadow-ring)] backdrop-blur sm:p-6">
                  <p className="text-sm font-medium text-ink">Dein Fortschritt</p>
                  <div className="mt-3">
                    <LiveProgress ids={items.map((item) => item.id)} label={`Fortschritt ${onboarding.title}`} />
                  </div>
                  {onboarding.contactPerson?.name && (
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-sm text-ink-muted">Deine Ansprechperson</p>
                      <PersonLine person={onboarding.contactPerson} />
                    </div>
                  )}
                </div>
              </div>
            </section>
          </Container>

          {sections.length > 0 && (
            <nav aria-label="Zeitabschnitte" className="sticky top-16 z-20 mt-6 border-b border-line/70 bg-white/85 backdrop-blur">
              <Container>
                <ol className="-mx-1 flex gap-1 overflow-x-auto py-2">
                  {sections.map((section) => (
                    <li key={section.value} className="shrink-0">
                      <a
                        href={`#${section.value}`}
                        className="nv-transition inline-flex min-h-11 items-center rounded-full px-4 text-sm text-ink-muted hover:bg-surface hover:text-ink"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                  {sources.length > 0 && (
                    <li className="shrink-0">
                      <a href="#quellen" className="nv-transition inline-flex min-h-11 items-center rounded-full px-4 text-sm text-ink-muted hover:bg-surface hover:text-ink">
                        Quellen
                      </a>
                    </li>
                  )}
                </ol>
              </Container>
            </nav>
          )}

          <Container className="mt-10">
            <div className="grid gap-16">
              {sections.map((section) => {
                const sectionIds = items.filter((item) => section.modules.some((m) => m._key === item.moduleKey)).map((item) => item.id)
                return (
                  <section key={section.value} id={section.value} aria-labelledby={`h-${section.value}`} className="scroll-mt-32">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-sm text-ink-subtle">{plural(section.modules.length, 'Modul', 'Module')}</p>
                        <h2 id={`h-${section.value}`} className="font-display mt-1 text-[2rem] text-ink sm:text-[2.5rem]">
                          {section.label}
                        </h2>
                      </div>
                      {sectionIds.length > 0 && (
                        <div className="w-full max-w-60">
                          <LiveProgress ids={sectionIds} label={`Fortschritt ${section.label}`} />
                        </div>
                      )}
                    </div>
                    <div className="mt-6 grid gap-8">
                      {section.modules.map((module) => (
                        <ModuleSection key={module._key} module={module} startDate={onboarding.startDate} items={items} />
                      ))}
                    </div>
                  </section>
                )
              })}

              {sources.length > 0 && (
                <section id="quellen" aria-labelledby="h-quellen" className="scroll-mt-32 rounded-[var(--radius-section)] bg-surface p-6 sm:p-10">
                  <Eyebrow icon={<IconBook size={16} />}>Zum Nachlesen</Eyebrow>
                  <h2 id="h-quellen" className="font-display mt-2 text-[1.75rem] text-ink sm:text-[2.25rem]">
                    Quellen aus der Wissensbasis
                  </h2>
                  <ul className="mt-6 grid gap-2 md:grid-cols-2">
                    {sources.map((source) => (
                      <li key={source._key}>
                        <a
                          href={safeUrl(source.url) ?? '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nv-transition flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 hover:shadow-[var(--shadow-float)]"
                        >
                          <span className="text-ink">{source.title}</span>
                          <IconExternal size={16} className="shrink-0 text-ink-subtle" />
                          <span className="sr-only">(öffnet in neuem Tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </Container>
        </ProgressProvider>
      </PageShell>
      <AppFooter />
    </>
  )
}

function ModuleSection({module, startDate, items}: {module: Module; startDate: string | null; items: ReturnType<typeof trackItems>}) {
  const moduleIds = items.filter((item) => item.moduleKey === module._key).map((item) => item.id)
  return (
    <article id={`modul-${module._key}`} aria-labelledby={`t-${module._key}`} className="scroll-mt-32 rounded-[var(--radius-panel)] border border-line bg-white p-5 sm:p-8">
      <header className="grid gap-4 md:grid-cols-[1fr_220px] md:items-start">
        <div>
          <h3 id={`t-${module._key}`} className="font-display text-[1.625rem] text-ink sm:text-[2rem]">
            {module.title}
          </h3>
          {module.goal && (
            <p className="mt-2 text-ink-muted">
              <span className="font-medium text-ink">Ziel: </span>
              {module.goal}
            </p>
          )}
        </div>
        {moduleIds.length > 0 && <LiveProgress ids={moduleIds} label={`Fortschritt Modul ${module.title}`} />}
      </header>
      <div className="mt-6 grid gap-4">
        {module.blocks?.map((block) => (
          <BlockView key={block._key} block={block} context={{moduleKey: module._key, startDate}} />
        ))}
      </div>
    </article>
  )
}
