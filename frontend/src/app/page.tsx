import type {Metadata} from 'next'
import Link from 'next/link'
import {Suspense} from 'react'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {DateTile} from '@/components/blocks/block-view'
import {EmptyOnboardings, LoadingPage, UnassignedNotice} from '@/components/states'
import {IconArrowRight, IconBook, IconCalendar, IconCheck, IconExternal, IconFlag, IconTarget, IconUsers} from '@/components/ui/icons'
import {Avatar, Badge, ButtonLink, Card, Container, Eyebrow, SectionTitle, StatCard} from '@/components/ui/primitives'
import {ProgressBar, ProgressRing} from '@/components/ui/progress'
import {getViewer} from '@/lib/auth/viewer'
import {agenda, contacts, resources, summarize} from '@/lib/dashboard'
import {firstName, formatDate, formatShortDate, plural, relativeDayLabel, timingLabel, todayInZurich} from '@/lib/format'
import {KIND_LABEL} from '@/lib/progress/items'
import {getMyProgress} from '@/lib/progress/store'
import {getMyOnboardingsFull} from '@/sanity/lib/onboardings'

export const metadata: Metadata = {title: 'Übersicht'}

/** Dashboard nach dem Login (APP-09): Fortschritt, nächste Schritte, diese Woche, Personen, Ressourcen. */
export default function DashboardPage() {
  return (
    <Suspense fallback={<LoadingPage variant="dashboard" />}>
      <Dashboard />
    </Suspense>
  )
}

async function Dashboard() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />
  const [onboardings, progress] = await Promise.all([getMyOnboardingsFull(), getMyProgress()])
  const list = onboardings ?? []
  const today = todayInZurich()
  const name = firstName(result.viewer.name)

  if (list.length === 0) {
    return (
      <>
        <AppHeader name={result.viewer.name} />
        <PageShell>
          <Container className="pt-10 sm:pt-16">
            <h1 className="sr-only">Übersicht</h1>
            <EmptyOnboardings />
          </Container>
        </PageShell>
        <AppFooter />
      </>
    )
  }

  const {summaries, total, done, nextSteps} = summarize(list, progress, today)
  const {week, overdue, milestones} = agenda(list, progress, today)
  const people = contacts(list).slice(0, 4)
  const {items: links} = resources(list)
  const main = summaries.find((s) => s.day !== null && s.day >= 1) ?? summaries.find((s) => s.startDate) ?? summaries[0]
  const nextStep = nextSteps[0]
  const nextMilestone = milestones.find((m) => !m.done && m.date >= today)

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        {/* Hero wie die grosse Sektion der Vorlage: hellgrau, Radius 32, Verlauf */}
        <Container className="pt-4 sm:pt-6">
          <section aria-labelledby="hallo" className="relative overflow-hidden rounded-[var(--radius-section)] nv-gradient">
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-14">
              <div>
                <Eyebrow icon={<IconCalendar size={16} />}>{dayLabel(main.day, main.startDate)}</Eyebrow>
                <h1 id="hallo" className="font-display mt-4 text-[2.5rem] text-ink sm:text-[3.5rem]">
                  Hallo {name},
                  <br />
                  <span className="text-ink-muted">{heroLine(done, total)}</span>
                </h1>
                <p className="mt-5 max-w-xl text-lg text-ink-muted">
                  {plural(summaries.length, 'Onboarding ist', 'Onboardings sind')} für dich freigegeben. Hier siehst du, was als
                  Nächstes ansteht und wer dir hilft.
                </p>
                {nextStep && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href={nextStep.href}>
                      Weitermachen <IconArrowRight size={16} />
                    </ButtonLink>
                    <ButtonLink href="/onboardings" variant="secondary">
                      Alle Onboardings
                    </ButtonLink>
                  </div>
                )}
              </div>

              {/* Gesamtfortschritt als dunkle Karte mit Ring */}
              <div className="on-dark rounded-[var(--radius-panel)] bg-night p-6 text-on-night shadow-[var(--shadow-ring)] sm:p-7">
                <div className="flex items-center gap-5">
                  <ProgressRing done={done} total={total} label="Gesamtfortschritt über alle Onboardings" />
                  <div>
                    <p className="text-sm text-ink-on-dark-muted">Gesamtfortschritt</p>
                    <p className="font-display mt-1 text-[1.75rem] leading-tight">
                      {done} von {total}
                    </p>
                    <p className="text-sm text-ink-on-dark-muted">Aufgaben, Tasks, Quiz und Meilensteine</p>
                  </div>
                </div>
                {nextMilestone && (
                  <Link
                    href={nextMilestone.href}
                    className="nv-transition mt-6 flex items-center gap-3 rounded-2xl bg-on-night/10 p-4 hover:bg-on-night/15"
                  >
                    <IconTarget size={20} className="shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-ink-on-dark-muted">Nächster Meilenstein · {relativeDayLabel(nextMilestone.date, today)}</span>
                      <span className="block font-medium">{nextMilestone.title}</span>
                    </span>
                    <IconArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </section>
        </Container>

        {/* Kennzahlen im Stil der Dashboard-Karten der Vorlage */}
        <Container className="mt-6">
          <h2 className="sr-only">Kennzahlen</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <StatCard label="Erledigt" value={`${total ? Math.round((done / total) * 100) : 0}%`} hint={`${done} von ${total}`} />
            <StatCard label="Onboardings" value={summaries.length} hint={plural(summaries.reduce((s, o) => s + o.moduleCount, 0), 'Modul', 'Module')} />
            <StatCard label="Diese Woche" value={week.length} hint={week.length === 1 ? 'Eintrag' : 'Einträge'} />
            <StatCard label="Offen" value={nextSteps.length} hint={overdue.length ? `${overdue.length} überfällig` : 'nichts überfällig'} />
          </div>
        </Container>

        <Container className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
          {/* Nächste Schritte */}
          <section aria-labelledby="naechste-schritte">
            <SectionTitle id="naechste-schritte">Deine nächsten Schritte</SectionTitle>
            <p className="mt-2 text-ink-muted">Immer nur die nächsten drei. Den ganzen Plan findest du im Onboarding.</p>
            {nextSteps.length === 0 ? (
              <Card className="mt-5">
                <p className="inline-flex items-center gap-2 font-medium text-accent-strong">
                  <IconCheck /> Alles erledigt. Stark!
                </p>
              </Card>
            ) : (
              <ol className="mt-5 grid grid-cols-1 gap-3">
                {nextSteps.slice(0, 3).map((step, index) => (
                  <li key={`${step.onboardingTitle}-${step.id}`}>
                    <Link
                      href={step.href}
                      className={`nv-transition group flex items-center gap-4 rounded-[var(--radius-card)] p-4 sm:p-5 ${
                        index === 0 ? 'on-dark nv-gradient-dark text-on-night' : 'border border-line bg-card hover:border-ink'
                      }`}
                    >
                      <span
                        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                          index === 0 ? 'bg-on-night text-night' : 'bg-surface-strong text-ink'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm ${index === 0 ? 'text-ink-on-dark-muted' : 'text-ink-subtle'}`}>
                          {KIND_LABEL[step.kind]} · {timingLabel(step.timing)} · {step.moduleTitle}
                        </span>
                        <span className="mt-0.5 block font-medium">{step.label}</span>
                      </span>
                      <IconArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* Diese Woche */}
          <section aria-labelledby="diese-woche">
            <SectionTitle id="diese-woche">Diese Woche</SectionTitle>
            <p className="mt-2 text-ink-muted">Termine, Tasks und Meilensteine der nächsten 7 Tage.</p>
            {overdue.length > 0 && (
              <p className="mt-4 rounded-2xl bg-warm-soft px-4 py-3 text-sm text-warm">
                <span className="font-medium">{plural(overdue.length, 'Task ist', 'Tasks sind')} überfällig:</span>{' '}
                {overdue.map((entry) => entry.title).join(', ')}
              </p>
            )}
            {week.length === 0 ? (
              <Card className="mt-5">
                <p className="text-ink-muted">Diese Woche stehen keine Termine an.</p>
              </Card>
            ) : (
              <ul className="mt-5 grid grid-cols-1 gap-3">
                {week.map((entry) => (
                  <li key={entry.key}>
                    <Link href={entry.href} className="nv-transition flex gap-4 rounded-[var(--radius-card)] border border-line bg-card p-3.5 hover:border-ink">
                      <DateTile date={entry.date} day={null} />
                      <span className="min-w-0 flex-1 self-center">
                        <span className="flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
                          {relativeDayLabel(entry.date, today)}
                          {entry.time ? ` · ${entry.time} Uhr` : ''}
                          <Badge tone={entry.kind === 'event' ? 'neutral' : entry.kind === 'task' ? 'warm' : 'accent'}>
                            {entry.kind === 'event' ? 'Termin' : entry.kind === 'task' ? 'Task fällig' : 'Meilenstein'}
                          </Badge>
                        </span>
                        <span className="mt-0.5 block font-medium text-ink">
                          {entry.title}
                          {entry.done && <span className="ml-2 text-sm font-normal text-accent-strong">(erledigt)</span>}
                        </span>
                        {entry.location && <span className="block truncate text-sm text-ink-muted">{entry.location}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </Container>

        {/* Fortschritt pro Onboarding */}
        <Container className="mt-14 lg:mt-20">
          <section aria-labelledby="fortschritt">
            <SectionTitle
              id="fortschritt"
              action={
                <Link href="/onboardings" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline-offset-4 hover:underline">
                  Alle Onboardings <IconArrowRight size={16} />
                </Link>
              }
            >
              Dein Fortschritt
            </SectionTitle>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {summaries.map((summary) => (
                <li key={summary.id}>
                  <Link
                    href={`/onboardings/${summary.slug}`}
                    className="nv-transition group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-card p-5 hover:border-ink hover:shadow-[var(--shadow-float)] sm:p-6"
                  >
                    <span className="text-sm text-ink-subtle">
                      {summary.startDate ? `Start ${formatDate(summary.startDate)}` : 'Für alle bei Nordvik'}
                    </span>
                    <span className="mt-1 text-lg font-medium text-ink">{summary.title}</span>
                    <span className="mt-4 block">
                      <ProgressBar done={summary.done} total={summary.total} label={`Fortschritt ${summary.title}`} />
                    </span>
                    <span className="mt-4 flex flex-wrap gap-1.5">
                      {summary.phases.map((phase) => (
                        <Badge
                          key={phase.value}
                          tone={phase.done === phase.total ? 'accent' : 'neutral'}
                          icon={phase.done === phase.total ? <IconCheck size={12} /> : undefined}
                        >
                          {phase.label} {phase.done}/{phase.total}
                        </Badge>
                      ))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Container>

        <Container className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-10">
          {/* Ansprechpersonen */}
          <section aria-labelledby="personen">
            <SectionTitle
              id="personen"
              action={
                <Link href="/team" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline-offset-4 hover:underline">
                  Alle <IconArrowRight size={16} />
                </Link>
              }
            >
              Für dich da
            </SectionTitle>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {people.map((entry) => (
                <li key={entry.person._id}>
                  <Card className="h-full !p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={entry.person.name} />
                      <div className="min-w-0">
                        <p className="font-medium text-ink">{entry.person.name}</p>
                        <p className="truncate text-sm text-ink-muted">{entry.person.roleName}</p>
                      </div>
                    </div>
                    {entry.relation && (
                      <p className="mt-3">
                        <Badge tone="accent" icon={<IconUsers size={12} />}>
                          {entry.relation === 'buddy' ? 'Dein Buddy' : entry.relation === 'fuehrung' ? 'Führungskraft' : entry.relation === 'support' ? 'Support' : 'Fachlich'}
                        </Badge>
                      </p>
                    )}
                    <p className="mt-2 line-clamp-2 text-sm text-ink-muted">{entry.reasons[0]}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          {/* Nützliche Links und Ressourcen */}
          <section aria-labelledby="ressourcen">
            <SectionTitle
              id="ressourcen"
              action={
                <Link href="/ressourcen" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink underline-offset-4 hover:underline">
                  Alle <IconArrowRight size={16} />
                </Link>
              }
            >
              Nützliche Links
            </SectionTitle>
            {links.length === 0 ? (
              <Card className="mt-5">
                <p className="text-ink-muted">Noch keine Links in deinen Onboardings.</p>
              </Card>
            ) : (
              <ul className="mt-5 grid grid-cols-1 gap-2">
                {links.slice(0, 5).map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nv-transition flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 hover:border-ink"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface">
                        {link.kind === 'tool' ? <IconFlag size={16} /> : <IconBook size={16} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium text-ink">{link.title}</span>
                        <span className="block truncate text-sm text-ink-muted">{link.description ?? link.onboardingTitle}</span>
                      </span>
                      <IconExternal size={16} className="shrink-0 text-ink-subtle" />
                      <span className="sr-only">(öffnet in neuem Tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </Container>
      </PageShell>
      <AppFooter />
    </>
  )
}

function dayLabel(day: number | null, startDate: string | null) {
  if (day === null) return 'Dein Onboarding bei Nordvik'
  if (day < 1) return `Noch ${plural(1 - day, 'Tag', 'Tage')} bis zum Start am ${formatShortDate(startDate)}`
  return `Tag ${day} deines Onboardings`
}

function heroLine(done: number, total: number) {
  if (total === 0) return 'schön, bist du da.'
  const ratio = done / total
  if (ratio === 0) return 'schön, bist du da.'
  if (ratio < 0.5) return 'du bist gut gestartet.'
  if (ratio < 1) return 'mehr als die Hälfte ist geschafft.'
  return 'alles erledigt.'
}
