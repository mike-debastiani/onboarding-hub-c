'use client'

import {createStudioConfig} from '@onboarding-hub/studio/config'
import {dataset, projectId} from './env'

// Konfiguration für das eingebettete Studio unter /studio.
// «use client», weil die Konfiguration Funktionen und React-Komponenten enthält.
export default createStudioConfig({projectId, dataset, basePath: '/studio'})
