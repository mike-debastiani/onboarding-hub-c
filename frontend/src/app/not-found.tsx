import Link from 'next/link'

/** 404 ohne Hinweis, ob ein Onboarding existiert oder nur nicht freigegeben ist (SEC-02). */
export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold text-zinc-900">Seite nicht gefunden</h1>
      <p className="mt-2 text-zinc-700">Diese Seite gibt es nicht, oder sie ist für dich nicht freigegeben.</p>
      <Link href="/" className="mt-4 inline-flex min-h-11 items-center text-emerald-800 underline">
        Zu meinen Onboardings
      </Link>
    </main>
  )
}
