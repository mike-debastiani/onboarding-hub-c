import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {apiVersion} from './env'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {NordvikIcon} from './components/NordvikIcon'

type StudioOptions = {
  projectId: string
  dataset: string
  /** Pfad, unter dem das Studio läuft, zum Beispiel "/studio" in der Webapp. */
  basePath?: string
}

/**
 * Eine Studio-Konfiguration für beide Einsatzorte:
 * eingebettet in der Webapp unter /studio und eigenständig mit `npm run studio`.
 */
export function createStudioConfig({projectId, dataset, basePath}: StudioOptions) {
  return defineConfig({
    name: 'default',
    title: 'Onboarding Hub Nordvik',
    icon: NordvikIcon,
    projectId,
    dataset,
    basePath,
    plugins: [structureTool({structure}), visionTool({defaultApiVersion: apiVersion})],
    schema: {types: schemaTypes},
  })
}
