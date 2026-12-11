'use client'

import {useSyncExternalStore} from 'react'
import {THEME_KEY} from '@/lib/theme'
import {IconMoon, IconSun} from './ui/icons'

/** Liest den Modus direkt von <html class="dark"> und hört auf Änderungen. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {attributes: true, attributeFilter: ['class']})

  // Ohne eigene Wahl der Systemeinstellung folgen
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onSystem = () => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(THEME_KEY)
    } catch {}
    if (!stored) document.documentElement.classList.toggle('dark', media.matches)
  }
  media.addEventListener('change', onSystem)

  return () => {
    observer.disconnect()
    media.removeEventListener('change', onSystem)
  }
}

const isDarkNow = () => document.documentElement.classList.contains('dark')

/**
 * Umschalter Hell/Dunkel als Toggle-Button (WAI-ARIA APG): fester Name «Dunkles Design»,
 * Zustand über aria-pressed. Icon zeigt den aktuellen Modus, nur dekorativ.
 */
export function ThemeToggle({className = ''}: {className?: string}) {
  const dark = useSyncExternalStore(subscribe, isDarkNow, () => false)

  function toggle() {
    const next = !isDarkNow()
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dunkles Design"
      title={dark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln'}
      className={`nv-transition inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink hover:border-ink ${className}`}
    >
      {dark ? <IconSun size={18} /> : <IconMoon size={18} />}
    </button>
  )
}
