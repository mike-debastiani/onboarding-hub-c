import type {Metadata, Viewport} from 'next'
import Script from 'next/script'
import {ClerkProvider} from '@clerk/nextjs'
import {deDE} from '@clerk/localizations'
import {Geist, Hedvig_Letters_Serif, Nunito_Sans} from 'next/font/google'
import {clerkAppearance} from '@/lib/clerk-appearance'
import {themeInitScript} from '@/lib/theme'
import './globals.css'

const geistSans = Geist({variable: '--font-geist-sans', subsets: ['latin']})
// Serif für Headlines wie in der Designvorlage (ENT-27), Lizenz OFL
const hedvig = Hedvig_Letters_Serif({variable: '--font-hedvig', subsets: ['latin'], weight: '400'})
// Nur für die Wortmarke «nordvik» im Logo (ENT-30), Lizenz OFL
const nunito = Nunito_Sans({variable: '--font-nunito', subsets: ['latin'], weight: '600'})

export const metadata: Metadata = {
  title: {default: 'Nordvik Onboarding', template: '%s · Nordvik Onboarding'},
  description: 'Dein Onboarding bei Nordvik',
  // Inhalte nur nach Login, nichts indexieren
  robots: {index: false, follow: false},
}

export const viewport: Viewport = {
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#ffffff'},
    {media: '(prefers-color-scheme: dark)', color: '#111113'},
  ],
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    // suppressHydrationWarning: Das Skript setzt die Klasse «dark» vor React (ENT-32)
    <html lang="de-CH" suppressHydrationWarning className={`${geistSans.variable} ${hedvig.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#inhalt"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Zum Inhalt
        </a>
        <ClerkProvider localization={deDE} appearance={clerkAppearance} afterSignOutUrl="/sign-in">
          {children}
        </ClerkProvider>
        {/* Setzt Hell/Dunkel vor der Hydration, damit nichts aufblitzt (ENT-32) */}
        <Script id="nv-theme" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </body>
    </html>
  )
}
