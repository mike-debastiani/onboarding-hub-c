import {defineArrayMember, defineField, defineType} from 'sanity'
import {moduleContentFields} from '../objects/module'

/**
 * Vordefiniertes Modul (BLD-08). Wird beim Einfügen ins Onboarding kopiert,
 * damit Anpassungen pro Person die Vorlage nicht verändern.
 */
export const moduleTemplate = defineType({
  name: 'moduleTemplate',
  title: 'Modulvorlage',
  type: 'document',
  fields: [
    ...moduleContentFields,
    defineField({
      name: 'description',
      title: 'Wofür ist die Vorlage gedacht?',
      type: 'text',
      rows: 2,
      description: 'Interne Notiz für Führungskräfte und den Builder-Agenten. Erscheint nicht in der Webapp.',
    }),
    defineField({
      name: 'roles',
      title: 'Passend für Rollen',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'role'}]})],
      description: 'Leer lassen, wenn die Vorlage für alle Rollen passt.',
    }),
  ],
  preview: {
    select: {title: 'title', role0: 'roles.0.name'},
    prepare: ({title, role0}) => ({title, subtitle: role0 ? `Modulvorlage · ${role0}` : 'Modulvorlage · alle Rollen'}),
  },
})
