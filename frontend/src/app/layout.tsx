import type {Metadata} from 'next'
import {ClerkProvider} from '@clerk/nextjs'
import {deDE} from '@clerk/localizations'
import {Geist, Geist_Mono} from 'next/font/google'
import './globals.css'

const geistSans = Geist({variable: '--font-geist-sans', subsets: ['latin']})
const geistMono = Geist_Mono({variable: '--font-geist-mono', subsets: ['latin']})

export const metadata: Metadata = {
  title: {default: 'Nordvik Onboarding', template: '%s · Nordvik Onboarding'},
  description: 'Dein Onboarding bei Nordvik',
  // Inhalte nur nach Login, nichts indexieren
  robots: {index: false, follow: false},
}

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="de-CH" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ClerkProvider localization={deDE} afterSignOutUrl="/sign-in">
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}
