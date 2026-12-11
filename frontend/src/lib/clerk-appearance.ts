/**
 * Clerk-Komponenten im Nordvik-Stil (ENT-27, ENT-32): schwarze Pillen-Buttons, 16-px-Karten,
 * Serif-Titel. Farben aus docs/design/design-system.md, Kontraste dort geprüft.
 */
export const clerkAppearance = {
  // CSS-Variablen statt fester Werte, damit Clerk den Hell/Dunkel-Modus mitmacht (ENT-32)
  variables: {
    colorPrimary: 'var(--nv-ink)',
    colorPrimaryForeground: 'var(--nv-canvas)',
    colorForeground: 'var(--nv-ink)',
    colorMutedForeground: 'var(--nv-ink-muted)',
    colorBackground: 'var(--nv-card)',
    colorInput: 'var(--nv-card)',
    colorInputForeground: 'var(--nv-ink)',
    colorBorder: 'var(--nv-line-strong)',
    colorRing: 'var(--nv-accent)',
    colorDanger: 'var(--nv-danger)',
    colorSuccess: 'var(--nv-accent)',
    colorNeutral: 'var(--nv-ink)',
    fontFamily: 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif',
    fontSize: '1rem',
    borderRadius: '12px',
  },
  elements: {
    rootBox: 'w-full',
    cardBox: 'w-full max-w-none rounded-[24px] border border-line shadow-[var(--shadow-float)]',
    card: 'rounded-[24px] px-6 py-8 sm:px-8',
    headerTitle: 'font-display text-[1.75rem] text-ink',
    headerSubtitle: 'text-ink-muted',
    formFieldInput: 'min-h-11',
    formButtonPrimary:
      'min-h-11 rounded-full bg-ink text-[0.95rem] font-medium normal-case shadow-[var(--shadow-button)] hover:bg-ink/85',
    footer: 'bg-surface',
  },
} as const
