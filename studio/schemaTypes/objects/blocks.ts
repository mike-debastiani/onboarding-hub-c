import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * MVP-Blocktypen (docs/konzept/04): text, checklist, link, contact.
 * Die Namen tragen das Suffix «Block», weil «text» in Sanity ein reservierter
 * Grundtyp ist. Später folgen toolIntro, video, quiz und task.
 */

/** Herkunft eines Blocks, wenn er aus einer Blockvorlage kopiert wurde (BLD-08). */
const originFields = [
  defineField({
    name: 'basedOn',
    title: 'Basiert auf Vorlage',
    type: 'reference',
    to: [{type: 'blockTemplate'}],
    description: 'Wird beim Einfügen aus einer Vorlage gesetzt. Die Vorlage selbst bleibt unverändert.',
    readOnly: true,
    fieldset: 'origin',
  }),
  defineField({
    name: 'adapted',
    title: 'Für diese Person angepasst',
    type: 'boolean',
    initialValue: false,
    fieldset: 'origin',
  }),
]

const originFieldset = {
  name: 'origin',
  title: 'Herkunft',
  options: {collapsible: true, collapsed: true},
}

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'heading', title: 'Überschrift', type: 'string'}),
    defineField({
      name: 'body',
      title: 'Inhalt',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Zwischentitel', value: 'h3'},
          ],
          lists: [
            {title: 'Aufzählung', value: 'bullet'},
            {title: 'Nummeriert', value: 'number'},
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    ...originFields,
  ],
  preview: {
    select: {heading: 'heading'},
    prepare: ({heading}) => ({title: heading || 'Text ohne Überschrift', subtitle: 'Text'}),
  },
})

export const checklistBlock = defineType({
  name: 'checklistBlock',
  title: 'Checkliste',
  type: 'object',
  fieldsets: [originFieldset],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Aufgaben',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1),
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', items: 'items'},
    prepare: ({title, items}) => ({
      title,
      subtitle: `Checkliste · ${Array.isArray(items) ? items.length : 0} Aufgaben`,
    }),
  },
})

export const linkBlock = defineType({
  name: 'linkBlock',
  title: 'Link',
  type: 'object',
  fieldsets: [originFieldset],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['https', 'http']}),
    }),
    defineField({name: 'description', title: 'Beschreibung', type: 'text', rows: 2}),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', url: 'url'},
    prepare: ({title, url}) => ({title, subtitle: `Link · ${url ?? ''}`}),
  },
})

export const contactBlock = defineType({
  name: 'contactBlock',
  title: 'Kontakt',
  type: 'object',
  fieldsets: [originFieldset],
  fields: [
    defineField({
      name: 'person',
      title: 'Person',
      type: 'reference',
      to: [{type: 'person'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reason',
      title: 'Wofür ansprechen?',
      type: 'string',
      description: 'Zum Beispiel «Fragen zum Planungsassistenten».',
      validation: (rule) => rule.required(),
    }),
    ...originFields,
  ],
  preview: {
    select: {name: 'person.name', reason: 'reason'},
    prepare: ({name, reason}) => ({title: name ?? 'Person fehlt', subtitle: `Kontakt · ${reason ?? ''}`}),
  },
})

/** Die erlaubten Blocktypen, wiederverwendet in Modulen, Modul- und Blockvorlagen. */
export const blockMembers = [
  defineArrayMember({type: 'textBlock'}),
  defineArrayMember({type: 'checklistBlock'}),
  defineArrayMember({type: 'linkBlock'}),
  defineArrayMember({type: 'contactBlock'}),
]

export const blockTypes = [textBlock, checklistBlock, linkBlock, contactBlock]
