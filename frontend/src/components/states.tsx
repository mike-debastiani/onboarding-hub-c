import {AppHeader, PageShell} from './app-header'

/** Login ohne passende Person in Sanity (APP-01): verständlicher Hinweis, keine Onboardings. */
export function UnassignedNotice() {
  return (
    <>
      <AppHeader />
      <PageShell>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-950">
          <h1 className="text-lg font-semibold">Für dein Konto ist noch kein Onboarding hinterlegt</h1>
          <p className="mt-2">
            Du bist angemeldet, aber deine E-Mail-Adresse ist bei Nordvik noch keiner Person zugeordnet. Wende dich an
            deine Führungskraft oder an die Personalabteilung, damit sie dich erfassen.
          </p>
        </div>
      </PageShell>
    </>
  )
}

export function LoadingList() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-3">
      <span className="sr-only">Wird geladen …</span>
      {[0, 1].map((i) => (
        <div key={i} className="h-24 animate-pulse rounded-lg bg-zinc-100" />
      ))}
    </div>
  )
}
