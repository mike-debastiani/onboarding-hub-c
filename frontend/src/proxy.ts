import {clerkMiddleware, createRouteMatcher} from '@clerk/nextjs/server'

/**
 * Optimistische Prüfung vor jeder Anfrage (SEC-02, Flow 3).
 * Ohne Session leitet Clerk auf /sign-in um. Die eigentliche Berechtigung prüfen
 * die Seiten serverseitig erneut über src/lib/auth/viewer.ts.
 */
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  // Studio hat einen eigenen Sanity-Login (ENT-02).
  '/studio(.*)',
  // Webhook prüft die Signatur selbst (ENT-10).
  '/api/revalidate',
])

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    // Alle Seiten ausser Next.js-Interna und statischen Dateien
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
