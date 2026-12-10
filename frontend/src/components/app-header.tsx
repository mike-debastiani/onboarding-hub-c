import Link from 'next/link'
import {SignOutButton} from './sign-out-button'

export function AppHeader({name}: {name?: string}) {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link href="/" className="min-h-11 content-center font-semibold tracking-tight text-zinc-900">
          Nordvik <span className="font-normal text-zinc-500">Onboarding</span>
        </Link>
        <div className="flex items-center gap-2 text-sm">
          {name && <span className="hidden text-zinc-600 sm:inline">{name}</span>}
          <SignOutButton />
        </div>
      </div>
    </header>
  )
}

export function PageShell({children}: {children: React.ReactNode}) {
  return <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">{children}</main>
}
