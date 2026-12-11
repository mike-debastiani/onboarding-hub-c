'use client'

import {useCallback, useEffect, useRef, useState} from 'react'
import {useProgress} from './progress-context'
import {IconCheck} from './ui/icons'

export type SectionNavItem = {id: string; label: string; ids?: string[]}

/** Ab dieser Höhe unter dem Viewport-Rand gilt ein Abschnitt als «aktuell» (Header 64 px + Luft). */
const ACTIVE_OFFSET = 160

/** Browser ohne scrollend (Safari) erkennen das Scroll-Ende über eine kurze Pause. */
function supportsScrollEnd() {
  return 'onscrollend' in window
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Navigation der Zeitabschnitte eines Onboardings (APP-04, UX-07).
 * Ab 1024 px vertikal links und mitlaufend, darunter als waagrechte Leiste oben.
 * Der Abschnitt im Viewport ist hervorgehoben (aria-current), ein Klick scrollt weich hin,
 * ausser bei prefers-reduced-motion. Während des Scrollens bleibt das Ziel markiert,
 * damit die Hervorhebung nicht über die Zwischenabschnitte springt.
 */
export function SectionNav({items}: {items: SectionNavItem[]}) {
  const [active, setActive] = useState(items[0]?.id ?? '')
  const lockRef = useRef<string | null>(null)
  const listRef = useRef<HTMLOListElement>(null)

  // Scrollspy: letzter Abschnitt, dessen Oberkante den Schwellwert erreicht hat
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (lockRef.current) return
      let current = items[0]?.id ?? ''
      for (const item of items) {
        const element = document.getElementById(item.id)
        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET) current = item.id
      }
      // Am Seitenende den letzten Abschnitt markieren, auch wenn er kurz ist
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom && items.length > 0) current = items[items.length - 1].id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  // Mobile Leiste: aktiven Eintrag waagrecht ins Bild holen, ohne die Seite zu verschieben.
  // Erst wenn die Seite ruht, sonst bricht der Browser das weiche Scrollen der Leiste ab.
  useEffect(() => {
    let timer = 0
    const center = () => {
      window.clearTimeout(timer)
      if (lockRef.current) return // nach dem Klick-Scroll zieht unlock nach
      const list = listRef.current
      const link = list?.querySelector<HTMLElement>('[aria-current]')
      if (!list || !link || list.scrollWidth <= list.clientWidth) return
      const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left
      const left = list.scrollLeft + offset - (list.clientWidth - link.offsetWidth) / 2
      list.scrollTo({left, behavior: prefersReducedMotion() ? 'auto' : 'smooth'})
    }
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(center, 200)
    }
    center()
    const endEvent = supportsScrollEnd() ? 'scrollend' : 'scroll'
    const handler = supportsScrollEnd() ? center : onScroll
    window.addEventListener(endEvent, handler, {passive: true})
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener(endEvent, handler)
    }
  }, [])

  const go = useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    setActive(id)
    lockRef.current = id
    // Sperre lösen, sobald die Seite ruht: scrollend, sonst 150 ms ohne Scroll-Ereignis (Safari)
    let idle = 0
    const onScroll = () => {
      window.clearTimeout(idle)
      idle = window.setTimeout(unlock, 150)
    }
    const unlock = () => {
      window.clearTimeout(idle)
      window.removeEventListener('scrollend', unlock)
      window.removeEventListener('scroll', onScroll)
      if (lockRef.current !== id) return
      lockRef.current = null
      // Scrollspy und mobile Leiste nachziehen
      window.dispatchEvent(new Event('scroll'))
      if (supportsScrollEnd()) window.dispatchEvent(new Event('scrollend'))
    }
    if (supportsScrollEnd()) window.addEventListener('scrollend', unlock)
    else window.addEventListener('scroll', onScroll, {passive: true})
    idle = window.setTimeout(unlock, supportsScrollEnd() ? 10000 : 300) // falls gar nicht gescrollt wird
    target.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'})
    history.replaceState(null, '', `#${id}`)
    // Fokus mitnehmen, damit Tastatur und Screenreader im Abschnitt weitermachen (WCAG 2.4.3)
    target.focus({preventScroll: true})
  }, [])

  if (items.length === 0) return null

  return (
    <nav
      aria-label="Zeitabschnitte"
      className="sticky top-16 z-20 -mx-4 border-b border-line/70 bg-canvas/85 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none"
    >
      <p className="hidden px-4 pb-2 text-sm font-medium text-ink-subtle lg:block">Abschnitte</p>
      <ol ref={listRef} className="-mx-1 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:border-l lg:border-line lg:py-0">
        {items.map((item) => (
          <SectionLink key={item.id} item={item} active={item.id === active} onClick={go} />
        ))}
      </ol>
    </nav>
  )
}

function SectionLink({
  item,
  active,
  onClick,
}: {
  item: SectionNavItem
  active: boolean
  onClick: (event: React.MouseEvent<HTMLAnchorElement>, id: string) => void
}) {
  const {isDone} = useProgress()
  const total = item.ids?.length ?? 0
  const done = item.ids?.filter((id) => isDone(id)).length ?? 0
  const complete = total > 0 && done === total

  return (
    <li className="shrink-0 lg:-ml-px">
      <a
        href={`#${item.id}`}
        data-section={item.id}
        aria-current={active ? 'location' : undefined}
        onClick={(event) => onClick(event, item.id)}
        className={`nv-transition flex min-h-11 items-center justify-between gap-3 rounded-full px-4 text-sm lg:rounded-none lg:rounded-r-full lg:border-l-2 ${
          active
            ? 'bg-surface-strong font-medium text-ink lg:border-accent'
            : 'text-ink-muted hover:bg-surface hover:text-ink lg:border-transparent'
        }`}
      >
        <span>{item.label}</span>
        {total > 0 && (
          <span className="hidden items-center gap-1 text-ink-subtle tabular-nums lg:inline-flex">
            {complete && <IconCheck size={14} className="text-accent" />}
            <span aria-hidden="true">
              {done}/{total}
            </span>
            <span className="sr-only">
              , {done} von {total} erledigt
            </span>
          </span>
        )}
      </a>
    </li>
  )
}
