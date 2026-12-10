import {defineCliConfig} from 'sanity/cli'

// Für Schema-Deploy, TypeGen und Seed-Import. Werte aus studio/.env, siehe .env.example.
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  typegen: {
    path: '../frontend/src/**/*.{ts,tsx}',
    schema: '../frontend/src/sanity/schema.json',
    generates: '../frontend/src/sanity/types.ts',
  },
})
