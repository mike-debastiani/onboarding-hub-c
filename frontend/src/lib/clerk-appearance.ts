/**
 * Clerk-Komponenten im Nordvik-Stil (ENT-27): schwarze Pillen-Buttons, 16-px-Karten,
 * Serif-Titel. Farben aus docs/design/design-system.md, Kontraste dort geprüft.
 */
export const clerkAppearance = {
  variables: {
    colorPrimary: '#18181b',
    colorPrimaryForeground: '#ffffff',
    colorForeground: '#18181b',
    colorMutedForeground: '#52525b',
    colorBackground: '#ffffff',
    colorInput: '#ffffff',
    colorInputForeground: '#18181b',
    colorBorder: '#8a8a94',
    colorRing: '#2f6b4f',
    colorDanger: '#a1271b',
    colorSuccess: '#2f6b4f',
    fontFamily: 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif',
    fontSize: '1rem',
    borderRadius: '12px',
  },
  elements: {
    rootBox: 'w-full',
    cardBox: 'w-full max-w-none rounded-[24px] border border-line shadow-[0_1px_2px_rgb(0_0_0/0.06),0_10px_26px_-6px_rgb(0_0_0/0.1)]',
    card: 'rounded-[24px] px-6 py-8 sm:px-8',
    headerTitle: 'font-display text-[1.75rem] text-ink',
    headerSubtitle: 'text-ink-muted',
    formFieldInput: 'min-h-11',
    formButtonPrimary:
      'min-h-11 rounded-full bg-ink text-[0.95rem] font-medium normal-case shadow-[0_4px_8px_rgb(0_0_0/0.15)] hover:bg-zinc-800',
    footer: 'bg-surface',
  },
} as const
