'use client'

import Link from 'next/link'
import {useEffect} from 'react'
import {StateCard} from '@/components/states'
import {IconAlert} from '@/components/ui/icons'
import {buttonClass, Container} from '@/components/ui/primitives'

/**
 * Fehlerzustand (REL-01, UX-04): verständliche Meldung ohne Stacktrace.
 * error.digest ist die Korrelations-ID, unter der Next.js den Fehler im Server-Log ablegt.
 */
export default function ErrorPage({error, reset}: {error: Error & {digest?: string}; reset: () => void}) {
  useEffect(() => {
    console.error('Seite konnte nicht geladen werden', error.digest)
  }, [error.digest])

  return (
    <main id="inhalt" className="flex-1">
      <Container className="pt-10 sm:pt-16">
        <StateCard
          role="alert"
          tone="danger"
          icon={<IconAlert size={22} />}
          title="Das hat gerade nicht geklappt"
          action={
            <>
              <button type="button" onClick={reset} className={buttonClass('primary')}>
                Erneut versuchen
              </button>
              <Link href="/" className={buttonClass('secondary')}>
                Zur Übersicht
              </Link>
            </>
          }
        >
          Die Inhalte konnten nicht geladen werden. Versuche es in einem Moment noch einmal. Bleibt der Fehler, melde dich
          beim IT-Support{error.digest ? ` und nenne den Code ${error.digest}` : ''}.
        </StateCard>
      </Container>
    </main>
  )
}
