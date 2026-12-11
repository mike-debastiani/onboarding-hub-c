import type {Metadata, Viewport} from 'next'
import {ClerkProvider} from '@clerk/nextjs'
import {deDE} from '@clerk/localizations'
import {Geist, Hedvig_Letters_Serif, Nunito_Sans} from 'next/font/google'
import {clerkAppearance} from '@/lib/clerk-appearance'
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
  themeColor: '#ffffff',
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="de-CH" className={`${geistSans.variable} ${hedvig.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#inhalt"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Zum Inhalt
        </a>
        <ClerkProvider localization={deDE} appearance={clerkAppearance} afterSignOutUrl="/sign-in">
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}
