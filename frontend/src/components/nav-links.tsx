'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useRef} from 'react'
import {IconMenu} from './ui/icons'

export const NAV_ITEMS = [
  {href: '/', label: 'Übersicht'},
  {href: '/onboardings', label: 'Onboardings'},
  {href: '/team', label: 'Ansprechpersonen'},
  {href: '/ressourcen', label: 'Ressourcen'},
  {href: '/profil', label: 'Profil'},
] as const

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

/** Hauptnavigation Desktop: Pillen wie in der Vorlage, aktive Seite mit aria-current */
export function DesktopNav() {
  const pathname = usePathname()
  return (
    <ul className="hidden items-center gap-1 md:flex">
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`nv-transition inline-flex min-h-11 items-center rounded-full px-3.5 text-sm ${
                active ? 'bg-surface-strong font-medium text-ink' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Mobile Navigation mit <details>: ohne JavaScript bedienbar, Tastatur über <summary>.
 * Schliesst sich nach einem Seitenwechsel und mit Escape.
 */
export function MobileNav({children}: {children?: React.ReactNode}) {
  const pathname = usePathname()
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.open = false
  }, [pathname])

  return (
    <details
      ref={ref}
      className="group md:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && ref.current?.open) {
          ref.current.open = false
          ref.current.querySelector('summary')?.focus()
        }
      }}
    >
      <summary className="nv-transition inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white hover:border-ink">
        <IconMenu />
        <span className="sr-only">Menü</span>
      </summary>
      <div className="absolute inset-x-4 top-[4.25rem] z-40 rounded-[var(--radius-panel)] border border-line bg-white p-3 shadow-[var(--shadow-float)]">
        <ul className="grid gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-12 items-center rounded-2xl px-4 text-base ${
                    active ? 'bg-surface-strong font-medium text-ink' : 'text-ink hover:bg-surface'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
        {children && <div className="mt-2 border-t border-line pt-2">{children}</div>}
      </div>
    </details>
  )
}
