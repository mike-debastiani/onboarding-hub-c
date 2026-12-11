import type {Metadata} from 'next'
import {Suspense} from 'react'
import {AppFooter, AppHeader, PageShell} from '@/components/app-header'
import {LoadingPage, UnassignedNotice} from '@/components/states'
import {IconUser} from '@/components/ui/icons'
import {Avatar, Container, Eyebrow, PageTitle} from '@/components/ui/primitives'
import {getViewer} from '@/lib/auth/viewer'
import {getMyProgress} from '@/lib/progress/store'
import {ResetProgress} from './reset-progress'

export const metadata: Metadata = {title: 'Profil'}

/** Profil (APP-12, PRI-01): wer ich im System bin und welche Daten über mich gespeichert sind. */
export default function ProfilePage() {
  return (
    <Suspense fallback={<LoadingPage variant="list" />}>
      <Profile />
    </Suspense>
  )
}

async function Profile() {
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />
  const progress = await getMyProgress()
  const storedItems = Object.values(progress).reduce((sum, ids) => sum + ids.length, 0)
  const {viewer} = result

  return (
    <>
      <AppHeader name={viewer.name} />
      <PageShell>
        <Container className="pt-10 sm:pt-16">
          <Eyebrow icon={<IconUser size={16} />}>Profil</Eyebrow>
          <div className="mt-3">
            <PageTitle title="Dein Profil" sub="Und was wir über dich speichern." />
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <section aria-labelledby="person" className="rounded-[var(--radius-panel)] border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <Avatar name={viewer.name} size="lg" />
                <div>
                  <h2 id="person" className="font-display text-[1.75rem] text-ink">
                    {viewer.name}
                  </h2>
                  <p className="text-ink-muted">{viewer.roleName ?? 'Rolle nicht hinterlegt'}</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-ink-muted">
                Name und Rolle pflegt die Personalabteilung. Stimmt etwas nicht, wende dich an deine Führungskraft.
              </p>
            </section>

            <section aria-labelledby="daten" className="rounded-[var(--radius-panel)] bg-surface p-6 sm:p-8">
              <h2 id="daten" className="font-display text-[1.75rem] text-ink">
                Deine Daten
              </h2>
              <dl className="mt-5 grid gap-4 text-sm">
                <div className="rounded-2xl bg-white p-4">
                  <dt className="font-medium text-ink">Im Onboarding-System (Sanity)</dt>
                  <dd className="mt-1 text-ink-muted">Name, geschäftliche E-Mail und Rolle. Daraus ergibt sich, welche Onboardings du siehst.</dd>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <dt className="font-medium text-ink">In deinem Login-Konto (Clerk)</dt>
                  <dd className="mt-1 text-ink-muted">
                    Welche Aufgaben, Tasks, Quiz und Meilensteine du abgehakt hast: zurzeit {storedItems}{' '}
                    {storedItems === 1 ? 'Eintrag' : 'Einträge'}. Gespeichert werden nur die Kennungen, keine Quiz-Antworten
                    und keine Zeitpunkte. Deine Führungskraft sieht diesen Stand nicht.
                  </dd>
                </div>
              </dl>
              <div className="mt-6">
                <ResetProgress disabled={storedItems === 0} />
              </div>
            </section>
          </div>
        </Container>
      </PageShell>
      <AppFooter />
    </>
  )
}
