import type {Metadata} from 'next'
import {SignIn} from '@clerk/nextjs'
import {Suspense} from 'react'
import {IconCheck, IconLogo} from '@/components/ui/icons'

export const metadata: Metadata = {title: 'Anmelden'}

/**
 * Login (APP-01, SEC-01) im Stil der Designvorlage (ENT-27): Formular, Fehlermeldungen und
 * Throttling kommen von Clerk, das Aussehen per `appearance` (src/lib/clerk-appearance.ts).
 * Registrierung ist im Clerk-Dashboard gesperrt (Restricted), Konten legt die Firma an.
 */
export default function SignInPage() {
  return (
    <main id="inhalt" className="flex flex-1 flex-col bg-white lg:flex-row">
      {/* Linke Seite: Marke und Versprechen, auf Mobile kompakt oben */}
      <section
        aria-labelledby="willkommen"
        className="relative m-3 flex flex-col justify-between overflow-hidden rounded-[var(--radius-section)] nv-gradient p-6 sm:p-10 lg:m-4 lg:w-[52%] lg:p-14"
      >
        <p className="inline-flex items-center gap-2.5 text-ink">
          <IconLogo />
          <span className="text-[1.15rem] font-medium tracking-[-0.03em]">
            Nordvik <span className="text-ink-subtle">Onboarding</span>
          </span>
        </p>
        <div className="mt-10 lg:mt-0">
          <h1 id="willkommen" className="font-display text-[2.5rem] text-ink sm:text-[3.5rem] lg:text-[4rem]">
            Willkommen bei Nordvik.
            <br />
            <span className="text-ink-muted">Dein Start, Schritt für Schritt.</span>
          </h1>
          <ul className="mt-8 hidden gap-3 text-ink-muted sm:grid">
            {['Dein persönlicher Plan für die ersten 90 Tage', 'Wer dir wobei hilft, auf einen Blick', 'Dein Fortschritt, gespeichert auf jedem Gerät'].map(
              (text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/80 text-accent-strong">
                    <IconCheck size={16} />
                  </span>
                  {text}
                </li>
              ),
            )}
          </ul>
        </div>
        <p className="mt-10 hidden text-sm text-ink-muted lg:block">Fiktiver Firmencase · HCDI AI Bootcamp</p>
      </section>

      {/* Rechte Seite: Clerk-Formular */}
      <section aria-label="Anmeldung" className="flex flex-1 items-center justify-center px-4 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <Suspense fallback={<div className="h-96 w-full animate-pulse rounded-[24px] bg-surface" />}>
            <SignIn routing="path" path="/sign-in" fallbackRedirectUrl="/" withSignUp={false} />
          </Suspense>
          <p className="mt-6 text-center text-sm text-ink-muted">
            Noch kein Zugang? Deine Führungskraft oder die Personalabteilung richtet ihn für dich ein.
          </p>
        </div>
      </section>
    </main>
  )
}
