import {createStudioConfig} from './config'

// Eigenständiges Studio (npm run studio). Werte aus studio/.env, siehe .env.example.
export default createStudioConfig({
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
})
