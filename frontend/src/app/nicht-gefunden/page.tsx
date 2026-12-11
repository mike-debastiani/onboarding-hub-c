import NotFound from '../not-found'

/** Ziel des 404-Rewrites aus src/proxy.ts. Gleiche Meldung wie not-found.tsx (SEC-02). */
export const metadata = {title: 'Seite nicht gefunden'}

export default function NichtGefundenPage() {
  return <NotFound />
}
