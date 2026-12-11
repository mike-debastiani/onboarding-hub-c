/**
 * Clerk-Testadressen (nur Development-Instanz) tragen den Zusatz «+clerk_test»,
 * damit Clerk den festen Code 424242 akzeptiert. Für die Zuordnung zählt die Adresse ohne Zusatz.
 * In einer Production-Instanz (pk_live_) wird nichts entfernt (ENT-19).
 */
const isClerkDevInstance = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith('pk_test_') ?? false

export function normalizeEmail(email: string): string {
  const lower = email.trim().toLowerCase()
  return isClerkDevInstance ? lower.replace(/\+clerk_test(?=@)/, '') : lower
}
