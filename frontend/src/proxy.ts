import {clerkMiddleware, createRouteMatcher} from '@clerk/nextjs/server'
import {NextResponse} from 'next/server'
import {canViewOnboarding} from '@/lib/auth/can-view'

/**
 * Prüfung vor jeder Anfrage (SEC-02, Flow 3).
 * 1. Ohne Session leitet Clerk auf /sign-in um.
 * 2. Für /onboardings/[slug] wird die Berechtigung vor dem Rendern geprüft, damit fremde
 *    oder unbekannte Onboardings echten HTTP-Status 404 liefern (ENT-24).
 * Die Seiten prüfen danach serverseitig erneut über src/lib/auth/viewer.ts.
 */
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  // Studio hat einen eigenen Sanity-Login (ENT-02).
  '/studio(.*)',
  // Webhook prüft die Signatur selbst (ENT-10).
  '/api/revalidate',
  // Ziel des 404-Rewrites unten
  '/nicht-gefunden',
])

const ONBOARDING_DETAIL = /^\/onboardings\/([^/]+)\/?$/

export default clerkMiddleware(async (auth, request) => {
  if (isPublicRoute(request)) return

  const {sessionClaims} = await auth.protect()

  const match = request.nextUrl.pathname.match(ONBOARDING_DETAIL)
  if (match) {
    // E-Mail kommt als Claim aus dem Clerk-Session-Token (Clerk-Einstellung session.claims, ENT-24)
    const email = typeof sessionClaims?.email === 'string' ? sessionClaims.email : null
    const slug = decodeURIComponent(match[1])
    if (!email || !(await canViewOnboarding(email, slug))) {
      return NextResponse.rewrite(new URL('/nicht-gefunden', request.url), {status: 404})
    }
  }
})

export const config = {
  matcher: [
    // Alle Seiten ausser Next.js-Interna und statischen Dateien
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
