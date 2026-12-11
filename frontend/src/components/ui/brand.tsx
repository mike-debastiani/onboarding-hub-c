/**
 * Nordvik-Logo (ENT-30), Entwurf von Pia: docs/design/logo/.
 * Haus mit Satteldach, linke Wand, Diagonale und rechte Wand bilden ein N.
 * Das Signet ist inline, damit es ohne Netzwerkanfrage scharf rendert. Die Wortmarke ist
 * echter Text in Nunito Sans (statt SVG-Text), damit sie überall gleich aussieht und
 * Screenreader «Nordvik Onboarding» lesen.
 */

// Farben aus den Logo-Tokens (globals.css), im Dark Mode aufgehellt (ENT-32).
// Nordsee-Blau 7.0:1 auf Weiss, hell #8fb0cc 8.3:1 auf Dunkel. Salbeigrün nur als Akzent
// im Signet (Logos sind von WCAG 1.4.11 ausgenommen).
const BLUE = 'var(--color-brand-blue)'
const SAGE = 'var(--color-brand-sage)'

export function NordvikSignet({size = 32, className}: {size?: number; className?: string}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3.5}
    >
      <path d="M6 20 L24 7 L42 20" stroke={BLUE} />
      <path d="M12 40 V21" stroke={BLUE} />
      <path d="M36 40 V21" stroke={BLUE} />
      <path d="M12 21 L36 40" stroke={SAGE} />
    </svg>
  )
}

/** Signet und Wortmarke «nordvik» mit Produktzusatz «Onboarding». */
export function BrandMark({size = 32}: {size?: number}) {
  return (
    <span className="inline-flex items-center gap-2">
      <NordvikSignet size={size} />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="font-brand text-[1.3rem] font-semibold tracking-[0.05em] text-brand-ink">nordvik</span>
        <span className="text-[1rem] font-medium tracking-[-0.01em] text-ink-subtle">Onboarding</span>
      </span>
    </span>
  )
}
