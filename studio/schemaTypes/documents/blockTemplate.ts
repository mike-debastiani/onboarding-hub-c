import {defineField, defineType} from 'sanity'
import {blockMembers} from '../objects/blocks'

/**
 * Vordefinierter Block (BLD-08), zum Beispiel «Kontakt IT-Support».
 * Enthält genau einen Block, der beim Einfügen kopiert wird.
 */
export const blockTemplate = defineType({
  name: 'blockTemplate',
  title: 'Blockvorlage',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Name der Vorlage',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Wofür ist die Vorlage gedacht?',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'block',
      title: 'Block',
      type: 'array',
      of: blockMembers,
      validation: (rule) => rule.required().length(1).error('Eine Blockvorlage enthält genau einen Block.'),
    }),
  ],
  preview: {
    select: {title: 'title', type: 'block.0._type'},
    prepare: ({title, type}) => ({title, subtitle: `Blockvorlage · ${type ?? 'leer'}`}),
  },
})
