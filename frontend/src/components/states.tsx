import type {ReactNode} from 'react'
import {AppFooter, AppHeader, PageShell} from './app-header'
import {IconAlert, IconSpark} from './ui/icons'
import {ButtonLink, Container} from './ui/primitives'

/** Login ohne passende Person in Sanity (APP-01): verständlicher Hinweis, keine Onboardings. */
export function UnassignedNotice() {
  return (
    <>
      <AppHeader showNav={false} />
      <PageShell>
        <Container className="pt-10 sm:pt-16">
          <StateCard
            tone="warm"
            icon={<IconAlert size={22} />}
            title="Für dein Konto ist noch kein Onboarding hinterlegt"
          >
            Du bist angemeldet, aber deine E-Mail-Adresse ist bei Nordvik noch keiner Person zugeordnet. Wende dich an
            deine Führungskraft oder an die Personalabteilung, damit sie dich erfassen.
          </StateCard>
        </Container>
      </PageShell>
      <AppFooter />
    </>
  )
}

/** Einheitlicher Hinweis für leere, Fehler- und Sonderzustände (UX-04) */
export function StateCard({
  title,
  children,
  icon,
  tone = 'neutral',
  action,
  role,
  headingLevel = 'h1',
}: {
  title: string
  children: ReactNode
  icon?: ReactNode
  tone?: 'neutral' | 'warm' | 'danger'
  action?: ReactNode
  role?: 'alert' | 'status'
  headingLevel?: 'h1' | 'h2' | 'h3'
}) {
  const tones = {
    neutral: 'bg-surface text-ink',
    warm: 'bg-warm-soft text-ink',
    danger: 'bg-danger-soft text-ink',
  }
  const iconTones = {neutral: 'bg-white text-ink', warm: 'bg-white text-warm', danger: 'bg-white text-danger'}
  const Heading = headingLevel
  return (
    <div role={role} className={`mx-auto max-w-2xl rounded-[var(--radius-panel)] p-6 sm:p-10 ${tones[tone]}`}>
      <span className={`inline-flex size-11 items-center justify-center rounded-full ${iconTones[tone]}`}>
        {icon ?? <IconSpark size={22} />}
      </span>
      <Heading className="font-display mt-5 text-[1.75rem] sm:text-[2.25rem]">{title}</Heading>
      <div className="mt-3 text-ink-muted">{children}</div>
      {action && <div className="mt-6 flex flex-wrap gap-3">{action}</div>}
    </div>
  )
}

/** Leerer Zustand ohne freigegebene Onboardings (APP-03, UX-04) */
export function EmptyOnboardings({headingLevel = 'h2'}: {headingLevel?: 'h1' | 'h2'}) {
  return (
    <StateCard title="Noch kein Onboarding für dich freigegeben" headingLevel={headingLevel}>
      Sobald deine Führungskraft dein Onboarding freigibt, erscheint es hier. Bei Fragen wende dich an deine
      Führungskraft oder an die Personalabteilung.
    </StateCard>
  )
}

/** Skeleton im Rhythmus der Seiten. aria-busy kündigt das Laden an (UX-04). */
export function LoadingPage({variant = 'dashboard'}: {variant?: 'dashboard' | 'list' | 'detail'}) {
  const block = 'animate-pulse rounded-[var(--radius-card)] bg-surface-strong motion-reduce:animate-none'
  return (
    <>
      <div className="h-16 border-b border-line" />
      <main id="inhalt" aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Wird geladen …
        </p>
        <Container className="pt-6 sm:pt-8">
          <div className={`${block} h-56 rounded-[var(--radius-section)] sm:h-72`} />
          {variant === 'dashboard' && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${block} h-40`} />
              ))}
            </div>
          )}
          {variant !== 'dashboard' && (
            <div className="mt-8 space-y-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${block} h-28`} />
              ))}
            </div>
          )}
        </Container>
      </main>
    </>
  )
}

export function NotFoundContent() {
  return (
    <Container className="pt-10 sm:pt-16">
      <StateCard
        title="Seite nicht gefunden"
        action={
          <ButtonLink href="/" variant="primary">
            Zur Übersicht
          </ButtonLink>
        }
      >
        Diese Seite gibt es nicht, oder sie ist für dich nicht freigegeben.
      </StateCard>
    </Container>
  )
}
