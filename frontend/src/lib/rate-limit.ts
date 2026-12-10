import 'server-only'

/**
 * Einfaches Rate-Limit im Speicher (SEC-07): höchstens `limit` Anfragen pro Fenster und Schlüssel.
 *
 * Grenze: Auf Vercel hat jede Server-Instanz ihren eigenen Speicher. Bei mehreren
 * parallelen Instanzen gilt das Limit pro Instanz, nicht global. Für den MVP reicht das,
 * weil der Webhook zusätzlich signiert ist. Für ein globales Limit bräuchte es einen
 * gemeinsamen Speicher (z. B. Redis) oder die Vercel Firewall.
 */
export function createRateLimiter({limit, windowMs}: {limit: number; windowMs: number}) {
  const hits = new Map<string, number[]>()

  return function isAllowed(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs)
    if (recent.length >= limit) {
      hits.set(key, recent)
      return false
    }
    recent.push(now)
    hits.set(key, recent)
    return true
  }
}
