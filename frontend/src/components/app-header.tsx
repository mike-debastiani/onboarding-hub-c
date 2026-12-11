import Link from 'next/link'
import {DesktopNav, MobileNav} from './nav-links'
import {SignOutButton} from './sign-out-button'
import {IconLogo} from './ui/icons'
import {Avatar, Container} from './ui/primitives'

/** Kopfzeile wie in der Vorlage: Marke links, Navigation mittig, Person und Abmelden rechts. */
export function AppHeader({name, showNav = true}: {name?: string; showNav?: boolean}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <Container className="relative flex h-16 items-center justify-between gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-ink">
          <IconLogo />
          <span className="text-[1.15rem] font-medium tracking-[-0.03em]">
            Nordvik <span className="text-ink-subtle">Onboarding</span>
          </span>
        </Link>

        {showNav && (
          <nav aria-label="Hauptnavigation" className="hidden md:block">
            <DesktopNav />
          </nav>
        )}

        <div className="flex items-center gap-2">
          {name && (
            <span className="hidden items-center gap-2 text-sm text-ink-muted lg:inline-flex">
              <Avatar name={name} size="sm" />
              {name}
            </span>
          )}
          <span className="hidden md:inline-flex">
            <SignOutButton />
          </span>
          {showNav && (
            <nav aria-label="Hauptnavigation mobil" className="md:hidden">
              <MobileNav>
                <SignOutButton block />
              </MobileNav>
            </nav>
          )}
          {!showNav && (
            <span className="md:hidden">
              <SignOutButton />
            </span>
          )}
        </div>
      </Container>
    </header>
  )
}

export function PageShell({children, className = ''}: {children: React.ReactNode; className?: string}) {
  return (
    <main id="inhalt" tabIndex={-1} className={`flex-1 pb-16 outline-none ${className}`}>
      {children}
    </main>
  )
}

export function AppFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="flex flex-col gap-2 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Nordvik Onboarding · fiktiver Firmencase für das HCDI AI Bootcamp</p>
        <p>Fragen? Wende dich an deine Ansprechperson.</p>
      </Container>
    </footer>
  )
}
