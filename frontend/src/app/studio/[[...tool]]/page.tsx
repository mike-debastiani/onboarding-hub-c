import {NextStudio} from 'next-sanity/studio'
import config from '@/sanity/studio.config'

// Studio-Standards: keine Indexierung durch Suchmaschinen, passender Viewport.
export {metadata, viewport} from 'next-sanity/studio'

/**
 * Sanity Studio unter /studio (CMS-02). Der Login läuft über Sanity selbst:
 * Ohne Sanity-Konto mit Projektzugriff ist hier nichts sichtbar.
 */
export default function StudioPage() {
  return <NextStudio config={config} />
}
