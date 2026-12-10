import {blockTemplate} from './documents/blockTemplate'
import {moduleTemplate} from './documents/moduleTemplate'
import {onboarding} from './documents/onboarding'
import {person} from './documents/person'
import {role} from './documents/role'
import {blockTypes} from './objects/blocks'
import {module} from './objects/module'
import {source} from './objects/source'

export const schemaTypes = [
  // Dokumente
  onboarding,
  role,
  person,
  moduleTemplate,
  blockTemplate,
  // Eingebettete Objekte
  module,
  source,
  ...blockTypes,
]
