import type {Metadata} from 'next'
import {SignIn} from '@clerk/nextjs'
import {Suspense} from 'react'

export const metadata: Metadata = {title: 'Anmelden'}

/**
 * Login (APP-01, SEC-01). Formular, Fehlermeldungen und Throttling kommen von Clerk.
 * Registrierung ist im Clerk-Dashboard gesperrt (Restricted), Konten legt die Firma an.
 */
export default function SignInPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-zinc-50 px-4 py-10">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-800">Nordvik</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Willkommen zu deinem Onboarding</h1>
      </div>
      <Suspense fallback={<div className="h-96 w-full max-w-sm animate-pulse rounded-xl bg-white" />}>
        <SignIn routing="path" path="/sign-in" fallbackRedirectUrl="/" withSignUp={false} />
      </Suspense>
    </main>
  )
}
