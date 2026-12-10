import {defineField, defineType} from 'sanity'
import {createTemplateArrayInput} from '../../components/TemplateArrayInput'
import {blockMembers} from './blocks'

/** Zeitpunkte im Onboarding. Fixe Liste, damit die Webapp sauber sortieren kann. */
export const timingOptions = [
  {title: 'Vor dem Start', value: 'vor-start'},
  {title: 'Tag 1', value: 'tag-1'},
  {title: 'Woche 1', value: 'woche-1'},
  {title: 'Monat 1', value: 'monat-1'},
  {title: 'Monat 2–3', value: 'monat-2-3'},
]

/** Inhaltsfelder eines Moduls, gemeinsam für Modul im Onboarding und Modulvorlage. */
export const moduleContentFields = [
  defineField({
    name: 'title',
    title: 'Titel',
    type: 'string',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'timing',
    title: 'Zeitpunkt',
    type: 'string',
    options: {list: timingOptions, layout: 'dropdown'},
    validation: (rule) => rule.required(),
  }),
  defineField({name: 'goal', title: 'Ziel des Moduls', type: 'text', rows: 2}),
  defineField({
    name: 'blocks',
    title: 'Blöcke',
    type: 'array',
    of: blockMembers,
    components: {input: createTemplateArrayInput('block')},
    validation: (rule) => rule.required().min(1),
  }),
]

/** Modul als eingebettetes Objekt im Onboarding-Dokument. */
export const module = defineType({
  name: 'module',
  title: 'Modul',
  type: 'object',
  fieldsets: [{name: 'origin', title: 'Herkunft', options: {collapsible: true, collapsed: true}}],
  fields: [
    ...moduleContentFields,
    defineField({
      name: 'basedOn',
      title: 'Basiert auf Vorlage',
      type: 'reference',
      to: [{type: 'moduleTemplate'}],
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
  ],
  preview: {
    select: {title: 'title', timing: 'timing', template: 'basedOn.title'},
    prepare: ({title, timing, template}) => ({
      title,
      subtitle: [
        timingOptions.find((option) => option.value === timing)?.title,
        template ? `aus Vorlage «${template}»` : null,
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
