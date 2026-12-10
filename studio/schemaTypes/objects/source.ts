import {defineField, defineType} from 'sanity'

/** Quelle aus der Notion-Wissensbasis, auf der ein Onboarding beruht. */
export const source = defineType({
  name: 'source',
  title: 'Quelle',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL der Notion-Seite',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
  ],
})
