import {defineArrayMember, defineField, defineType} from 'sanity'
import {createTemplateArrayInput} from '../../components/TemplateArrayInput'

type OnboardingDraft = {audience?: 'all' | 'roles' | 'persons'}

const audienceLabels: Record<string, string> = {
  all: 'Alle',
  roles: 'Rollen',
  persons: 'Personen',
}

export const onboarding = defineType({
  name: 'onboarding',
  title: 'Onboarding',
  type: 'document',
  groups: [
    {name: 'content', title: 'Inhalt', default: true},
    {name: 'visibility', title: 'Sichtbarkeit'},
    {name: 'meta', title: 'Quellen und Status'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'summary', title: 'Kurzbeschreibung', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'startDate', title: 'Startdatum', type: 'date', group: 'content'}),
    defineField({
      name: 'contactPerson',
      title: 'Ansprechperson',
      type: 'reference',
      to: [{type: 'person'}],
      group: 'content',
    }),
    defineField({
      name: 'modules',
      title: 'Module',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'module'})],
      components: {input: createTemplateArrayInput('module')},
      validation: (rule) => rule.required().min(1).error('Mindestens ein Modul ist nötig.'),
    }),

    defineField({
      name: 'audience',
      title: 'Wer sieht dieses Onboarding?',
      type: 'string',
      group: 'visibility',
      options: {
        list: [
          {title: 'Alle eingeloggten Personen', value: 'all'},
          {title: 'Bestimmte Rollen', value: 'roles'},
          {title: 'Bestimmte Personen', value: 'persons'},
        ],
        layout: 'radio',
      },
      initialValue: 'persons',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'roles',
      title: 'Rollen',
      type: 'array',
      group: 'visibility',
      of: [defineArrayMember({type: 'reference', to: [{type: 'role'}]})],
      hidden: ({document}) => (document as OnboardingDraft | undefined)?.audience !== 'roles',
      validation: (rule) =>
        rule.custom((roles, context) => {
          const audience = (context.document as OnboardingDraft | undefined)?.audience
          if (audience === 'roles' && (!Array.isArray(roles) || roles.length === 0)) {
            return 'Bei Sichtbarkeit «Bestimmte Rollen» mindestens eine Rolle wählen.'
          }
          return true
        }),
    }),
    defineField({
      name: 'persons',
      title: 'Personen',
      type: 'array',
      group: 'visibility',
      of: [defineArrayMember({type: 'reference', to: [{type: 'person'}]})],
      hidden: ({document}) => (document as OnboardingDraft | undefined)?.audience !== 'persons',
      validation: (rule) =>
        rule.custom((persons, context) => {
          const audience = (context.document as OnboardingDraft | undefined)?.audience
          if (audience === 'persons' && (!Array.isArray(persons) || persons.length === 0)) {
            return 'Bei Sichtbarkeit «Bestimmte Personen» mindestens eine Person wählen.'
          }
          return true
        }),
    }),

    defineField({
      name: 'sources',
      title: 'Quellen (Notion)',
      type: 'array',
      group: 'meta',
      of: [defineArrayMember({type: 'source'})],
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'meta',
      options: {
        list: [
          {title: 'Aktiv', value: 'aktiv'},
          {title: 'Archiviert', value: 'archiviert'},
        ],
        layout: 'radio',
      },
      initialValue: 'aktiv',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', audience: 'audience', status: 'status'},
    prepare: ({title, audience, status}) => ({
      title,
      subtitle: [audienceLabels[audience] ?? 'Sichtbarkeit fehlt', status === 'archiviert' ? 'archiviert' : null]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
