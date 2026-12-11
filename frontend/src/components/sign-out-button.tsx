'use client'

import {useClerk} from '@clerk/nextjs'
import {useState} from 'react'

/**
 * Abmelden (SEC-03). Beendet die Clerk-Session und lädt die Login-Seite komplett neu,
 * damit keine geschützte Ansicht im Client-Router-Cache bleibt.
 */
export function SignOutButton({block = false}: {block?: boolean}) {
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
      className={
        block
          ? 'flex min-h-12 w-full items-center rounded-2xl px-4 text-left text-base text-ink hover:bg-surface disabled:opacity-60'
          : 'nv-transition inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-ink hover:border-ink disabled:opacity-60'
      }
    >
      {pending ? 'Abmelden …' : 'Abmelden'}
    </button>
  )
}
