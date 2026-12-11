'use client'

import {useEffect} from 'react'

/**
 * Fehlerzustand (REL-01): verständliche Meldung ohne Stacktrace.
 * error.digest ist die Korrelations-ID, unter der Next.js den Fehler im Server-Log ablegt.
 */
export default function ErrorPage({error, reset}: {error: Error & {digest?: string}; reset: () => void}) {
  useEffect(() => {
    console.error('Seite konnte nicht geladen werden', error.digest)
  }, [error.digest])

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-950">
        <h1 className="text-lg font-semibold">Das hat gerade nicht geklappt</h1>
        <p className="mt-2">
          Die Inhalte konnten nicht geladen werden. Versuche es in einem Moment noch einmal. Bleibt der Fehler, melde
          dich beim IT-Support{error.digest ? ` und nenne den Code ${error.digest}` : ''}.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 min-h-11 rounded-md bg-red-900 px-4 font-medium text-white hover:bg-red-800"
        >
          Erneut versuchen
        </button>
      </div>
    </main>
  )
}
