'use client'

import {useClerk} from '@clerk/nextjs'
import {useState} from 'react'

/**
 * Abmelden (SEC-03). Beendet die Clerk-Session und lädt die Login-Seite komplett neu,
 * damit keine geschützte Ansicht im Client-Router-Cache bleibt.
 */
export function SignOutButton() {
  const {signOut} = useClerk()
  const [pending, setPending] = useState(false)

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true)
        await signOut({redirectUrl: '/sign-in'})
        window.location.replace('/sign-in')
      }}
      className="min-h-11 rounded-md px-3 text-sm font-medium text-zinc-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:opacity-60"
    >
      {pending ? 'Abmelden …' : 'Abmelden'}
    </button>
  )
}
