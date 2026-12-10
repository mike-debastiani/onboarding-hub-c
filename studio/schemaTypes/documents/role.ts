import {defineField, defineType} from 'sanity'

export const role = defineType({
  name: 'role',
  title: 'Rolle',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'description', title: 'Beschreibung', type: 'text', rows: 3}),
  ],
})
