import {BlockquoteIcon} from '@sanity/icons/Blockquote'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {LinkIcon} from '@sanity/icons/Link'
import {PlayIcon} from '@sanity/icons/Play'
import {RocketIcon} from '@sanity/icons/Rocket'
import {TargetIcon} from '@sanity/icons/Target'
import {TaskIcon} from '@sanity/icons/Task'
import {UserIcon} from '@sanity/icons/User'
import {WrenchIcon} from '@sanity/icons/Wrench'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Blocktypen eines Moduls (docs/konzept/04, Katalog in docs/research/onboarding-content.md).
 * MVP: textBlock, checklistBlock, linkBlock, contactBlock.
 * Erweiterung (ENT-25, CMS-08, CMS-09): videoBlock, toolIntroBlock, quizBlock, taskBlock,
 * milestoneBlock, eventBlock, faqBlock, quoteBlock, resourceListBlock.
 * Die Namen tragen das Suffix «Block», weil «text» in Sanity ein reservierter Grundtyp ist.
 * Neue Felder an bestehenden Typen sind immer optional, damit vorhandene Daten gültig bleiben.
 */

/** Herkunft eines Blocks, wenn er aus einer Blockvorlage kopiert wurde (BLD-08, ENT-08). */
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

const httpUrl = (title = 'URL') =>
  defineField({
    name: 'url',
    title,
    type: 'url',
    validation: (rule) => rule.required().uri({scheme: ['https', 'http']}),
  })

/** Tag im Onboarding, relativ zum Startdatum. So bleiben Vorlagen für jedes Startdatum gültig (ENT-25). */
const dayField = (description: string) =>
  defineField({
    name: 'day',
    title: 'Tag im Onboarding',
    type: 'number',
    description,
    validation: (rule) => rule.required().integer().min(-30).max(365),
  })

const plural = (count: unknown, one: string, many: string) => {
  const n = Array.isArray(count) ? count.length : 0
  return `${n} ${n === 1 ? one : many}`
}

// ---------------------------------------------------------------------------
// MVP-Blöcke
// ---------------------------------------------------------------------------

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  icon: DocumentTextIcon,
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
    prepare: ({heading}) => ({title: heading || 'Text ohne Überschrift', subtitle: 'Text', media: DocumentTextIcon}),
  },
})

export const checklistBlock = defineType({
  name: 'checklistBlock',
  title: 'Checkliste',
  type: 'object',
  icon: CheckmarkCircleIcon,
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
      description: 'Die neue Person kann jede Aufgabe abhaken. Der Stand wird pro Aufgabentext gespeichert.',
      validation: (rule) => rule.required().min(1).unique(),
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', items: 'items'},
    prepare: ({title, items}) => ({
      title,
      subtitle: `Checkliste · ${plural(items, 'Aufgabe', 'Aufgaben')}`,
      media: CheckmarkCircleIcon,
    }),
  },
})

export const linkBlock = defineType({
  name: 'linkBlock',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fieldsets: [originFieldset],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    httpUrl(),
    defineField({name: 'description', title: 'Beschreibung', type: 'text', rows: 2}),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', url: 'url'},
    prepare: ({title, url}) => ({title, subtitle: `Link · ${url ?? ''}`, media: LinkIcon}),
  },
})

const contactRelations = [
  {title: 'Buddy', value: 'buddy'},
  {title: 'Führungskraft', value: 'fuehrung'},
  {title: 'Fachliche Ansprechperson', value: 'fachlich'},
  {title: 'Support', value: 'support'},
]

export const contactBlock = defineType({
  name: 'contactBlock',
  title: 'Kontakt / Ansprechperson',
  type: 'object',
  icon: UserIcon,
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
    defineField({
      name: 'relation',
      title: 'Art der Ansprechperson',
      type: 'string',
      description: 'Optional. Buddy und Führungskraft erscheinen im Dashboard hervorgehoben.',
      options: {list: contactRelations, layout: 'radio', direction: 'horizontal'},
    }),
    ...originFields,
  ],
  preview: {
    select: {name: 'person.name', reason: 'reason', relation: 'relation'},
    prepare: ({name, reason, relation}) => ({
      title: name ?? 'Person fehlt',
      subtitle: [
        contactRelations.find((option) => option.value === relation)?.title ?? 'Kontakt',
        reason,
      ]
        .filter(Boolean)
        .join(' · '),
      media: UserIcon,
    }),
  },
})

// ---------------------------------------------------------------------------
// Erweiterte Blöcke (ENT-25)
// ---------------------------------------------------------------------------

export const videoBlock = defineType({
  name: 'videoBlock',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  description: 'Zum Beispiel ein Willkommensvideo der Führungskraft. Kurz halten, höchstens 6 Minuten.',
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'url',
      title: 'Link zum Video',
      type: 'url',
      description: 'Nur https. Die Webapp verlinkt das Video, sie bettet keinen fremden Player ein.',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
    defineField({
      name: 'durationMinutes',
      title: 'Dauer in Minuten',
      type: 'number',
      validation: (rule) => [
        rule.integer().min(1).max(60),
        rule.max(6).warning('Kurze Videos (bis 6 Minuten) werden eher fertig geschaut.'),
      ],
    }),
    defineField({name: 'description', title: 'Worum geht es?', type: 'text', rows: 2}),
    defineField({
      name: 'transcript',
      title: 'Transkript',
      type: 'text',
      rows: 6,
      description: 'Für Personen, die das Video nicht hören oder sehen können (A11Y-08).',
      validation: (rule) => rule.required().warning('Ohne Transkript ist das Video nicht barrierefrei.'),
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', minutes: 'durationMinutes'},
    prepare: ({title, minutes}) => ({
      title,
      subtitle: `Video${minutes ? ` · ${minutes} Min.` : ''}`,
      media: PlayIcon,
    }),
  },
})

export const toolIntroBlock = defineType({
  name: 'toolIntroBlock',
  title: 'Tool-Einführung',
  type: 'object',
  icon: WrenchIcon,
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'toolName', title: 'Name des Tools', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'purpose',
      title: 'Wofür du es brauchst',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'access',
      title: 'So bekommst du Zugang',
      type: 'text',
      rows: 2,
      description: 'Zum Beispiel «Konto legt der IT-Support am ersten Tag an».',
    }),
    defineField({
      name: 'firstSteps',
      title: 'Erste Schritte',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1).max(7),
    }),
    defineField({
      name: 'url',
      title: 'Link zum Tool oder zur Anleitung',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https', 'http']}),
    }),
    defineField({
      name: 'contact',
      title: 'Ansprechperson bei Fragen',
      type: 'reference',
      to: [{type: 'person'}],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'toolName', steps: 'firstSteps'},
    prepare: ({title, steps}) => ({
      title,
      subtitle: `Tool-Einführung · ${plural(steps, 'Schritt', 'Schritte')}`,
      media: WrenchIcon,
    }),
  },
})

type QuizOption = {text?: string; correct?: boolean}

export const quizBlock = defineType({
  name: 'quizBlock',
  title: 'Quiz / Wissenscheck',
  type: 'object',
  icon: HelpCircleIcon,
  description: 'Kurzer Selbsttest. Die Antworten werden nicht ausgewertet oder an die Führungskraft gemeldet.',
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', title: 'Einleitung', type: 'text', rows: 2}),
    defineField({
      name: 'questions',
      title: 'Fragen',
      type: 'array',
      validation: (rule) => rule.required().min(1).max(10),
      of: [
        defineArrayMember({
          name: 'quizQuestion',
          title: 'Frage',
          type: 'object',
          fields: [
            defineField({name: 'question', title: 'Frage', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'options',
              title: 'Antworten',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'quizOption',
                  title: 'Antwort',
                  type: 'object',
                  fields: [
                    defineField({name: 'text', title: 'Antwort', type: 'string', validation: (rule) => rule.required()}),
                    defineField({name: 'correct', title: 'Richtig', type: 'boolean', initialValue: false}),
                  ],
                  preview: {
                    select: {title: 'text', correct: 'correct'},
                    prepare: ({title, correct}) => ({title, subtitle: correct ? 'richtig' : 'falsch'}),
                  },
                }),
              ],
              validation: (rule) =>
                rule
                  .required()
                  .min(2)
                  .max(5)
                  .custom((options) => {
                    const list = (options ?? []) as QuizOption[]
                    return list.filter((option) => option.correct).length === 1
                      ? true
                      : 'Genau eine Antwort als richtig markieren.'
                  }),
            }),
            defineField({
              name: 'explanation',
              title: 'Erklärung nach dem Antworten',
              type: 'text',
              rows: 2,
              description: 'Wird nach der Antwort gezeigt, egal ob richtig oder falsch.',
            }),
          ],
          preview: {
            select: {title: 'question', options: 'options'},
            prepare: ({title, options}) => ({title, subtitle: plural(options, 'Antwort', 'Antworten')}),
          },
        }),
      ],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', questions: 'questions'},
    prepare: ({title, questions}) => ({
      title,
      subtitle: `Quiz · ${plural(questions, 'Frage', 'Fragen')}`,
      media: HelpCircleIcon,
    }),
  },
})

export const taskBlock = defineType({
  name: 'taskBlock',
  title: 'Dein erster Task',
  type: 'object',
  icon: TaskIcon,
  description: 'Eine echte, kleine Aufgabe aus dem Alltag mit klarem Ergebnis.',
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'goal', title: 'Ziel', type: 'text', rows: 2, validation: (rule) => rule.required()}),
    defineField({
      name: 'steps',
      title: 'Vorgehen',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.max(7),
    }),
    defineField({
      name: 'deliverable',
      title: 'Ergebnis / Abgabe',
      type: 'string',
      description: 'Woran erkennt man, dass der Task erledigt ist?',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dueDay',
      title: 'Erledigt bis Tag',
      type: 'number',
      description: '1 = erster Arbeitstag. Die Webapp rechnet das Datum aus dem Startdatum aus.',
      validation: (rule) => rule.integer().min(1).max(365),
    }),
    defineField({
      name: 'reviewer',
      title: 'Besprechen mit',
      type: 'reference',
      to: [{type: 'person'}],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', dueDay: 'dueDay'},
    prepare: ({title, dueDay}) => ({
      title,
      subtitle: `Task${dueDay ? ` · bis Tag ${dueDay}` : ''}`,
      media: TaskIcon,
    }),
  },
})

export const milestoneBlock = defineType({
  name: 'milestoneBlock',
  title: 'Meilenstein',
  type: 'object',
  icon: TargetIcon,
  description: 'Etappenziel, zum Beispiel nach 30, 60 oder 90 Tagen, oft mit einem Gespräch verbunden.',
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    dayField('Typisch 30, 60 oder 90. 1 = erster Arbeitstag.'),
    defineField({name: 'description', title: 'Beschreibung', type: 'text', rows: 2}),
    defineField({
      name: 'criteria',
      title: 'Daran erkennst du, dass du es geschafft hast',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1).max(6),
    }),
    defineField({
      name: 'checkInWith',
      title: 'Gespräch mit',
      type: 'reference',
      to: [{type: 'person'}],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', day: 'day'},
    prepare: ({title, day}) => ({title, subtitle: `Meilenstein · Tag ${day ?? '?'}`, media: TargetIcon}),
  },
})

export const eventBlock = defineType({
  name: 'eventBlock',
  title: 'Termin / Event',
  type: 'object',
  icon: CalendarIcon,
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    dayField('1 = erster Arbeitstag, 0 oder negativ = vor dem Start. Die Webapp rechnet das Datum aus.'),
    defineField({
      name: 'startTime',
      title: 'Uhrzeit',
      type: 'string',
      description: 'Format HH:MM, zum Beispiel 08:30',
      validation: (rule) =>
        rule.regex(/^([01]\d|2[0-3]):[0-5]\d$/, {name: 'Uhrzeit', invert: false}).error('Bitte im Format HH:MM'),
    }),
    defineField({
      name: 'durationMinutes',
      title: 'Dauer in Minuten',
      type: 'number',
      validation: (rule) => rule.integer().min(5).max(600),
    }),
    defineField({name: 'location', title: 'Ort', type: 'string', description: 'Zum Beispiel «Haus Zürich-Nord, Personaleingang»'}),
    defineField({name: 'description', title: 'Beschreibung', type: 'text', rows: 2}),
    defineField({
      name: 'bring',
      title: 'Mitbringen',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({name: 'host', title: 'Gastgeber:in', type: 'reference', to: [{type: 'person'}]}),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', day: 'day', time: 'startTime'},
    prepare: ({title, day, time}) => ({
      title,
      subtitle: `Termin · Tag ${day ?? '?'}${time ? `, ${time}` : ''}`,
      media: CalendarIcon,
    }),
  },
})

export const faqBlock = defineType({
  name: 'faqBlock',
  title: 'FAQ',
  type: 'object',
  icon: BlockquoteIcon,
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', initialValue: 'Häufige Fragen'}),
    defineField({
      name: 'items',
      title: 'Fragen und Antworten',
      type: 'array',
      validation: (rule) => rule.required().min(1).max(12),
      of: [
        defineArrayMember({
          name: 'faqItem',
          title: 'Frage',
          type: 'object',
          fields: [
            defineField({name: 'question', title: 'Frage', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'answer', title: 'Antwort', type: 'text', rows: 3, validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        }),
      ],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', items: 'items'},
    prepare: ({title, items}) => ({
      title: title || 'Häufige Fragen',
      subtitle: `FAQ · ${plural(items, 'Frage', 'Fragen')}`,
      media: BlockquoteIcon,
    }),
  },
})

export const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Zitat / Wert',
  type: 'object',
  icon: RocketIcon,
  description: 'Persönliches Wort oder ein Unternehmenswert mit kurzer Erklärung.',
  fieldsets: [originFieldset],
  fields: [
    defineField({
      name: 'value',
      title: 'Wert',
      type: 'string',
      description: 'Optional, zum Beispiel «Wir planen mit, nicht für die Kundschaft».',
    }),
    defineField({
      name: 'quote',
      title: 'Zitat',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(400),
    }),
    defineField({name: 'author', title: 'Von', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'authorRole', title: 'Funktion', type: 'string'}),
    ...originFields,
  ],
  preview: {
    select: {quote: 'quote', author: 'author', value: 'value'},
    prepare: ({quote, author, value}) => ({
      title: value || quote,
      subtitle: `Zitat · ${author ?? ''}`,
      media: RocketIcon,
    }),
  },
})

const resourceKinds = [
  {title: 'Artikel', value: 'artikel'},
  {title: 'Video', value: 'video'},
  {title: 'Dokument', value: 'dokument'},
  {title: 'Tool', value: 'tool'},
  {title: 'Kurs', value: 'kurs'},
]

export const resourceListBlock = defineType({
  name: 'resourceListBlock',
  title: 'Ressourcen-Liste',
  type: 'object',
  icon: DocumentsIcon,
  fieldsets: [originFieldset],
  fields: [
    defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'items',
      title: 'Ressourcen',
      type: 'array',
      validation: (rule) => rule.required().min(1).max(12),
      of: [
        defineArrayMember({
          name: 'resource',
          title: 'Ressource',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required()}),
            httpUrl(),
            defineField({name: 'description', title: 'Kurzbeschreibung', type: 'string'}),
            defineField({
              name: 'kind',
              title: 'Art',
              type: 'string',
              options: {list: resourceKinds, layout: 'dropdown'},
              initialValue: 'artikel',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'url'}},
        }),
      ],
    }),
    ...originFields,
  ],
  preview: {
    select: {title: 'title', items: 'items'},
    prepare: ({title, items}) => ({
      title,
      subtitle: `Ressourcen · ${plural(items, 'Eintrag', 'Einträge')}`,
      media: DocumentsIcon,
    }),
  },
})

/** Die erlaubten Blocktypen, wiederverwendet in Modulen, Modul- und Blockvorlagen. */
export const blockMembers = [
  defineArrayMember({type: 'textBlock'}),
  defineArrayMember({type: 'checklistBlock'}),
  defineArrayMember({type: 'linkBlock'}),
  defineArrayMember({type: 'contactBlock'}),
  defineArrayMember({type: 'videoBlock'}),
  defineArrayMember({type: 'toolIntroBlock'}),
  defineArrayMember({type: 'quizBlock'}),
  defineArrayMember({type: 'taskBlock'}),
  defineArrayMember({type: 'milestoneBlock'}),
  defineArrayMember({type: 'eventBlock'}),
  defineArrayMember({type: 'faqBlock'}),
  defineArrayMember({type: 'quoteBlock'}),
  defineArrayMember({type: 'resourceListBlock'}),
]

export const blockTypes = [
  textBlock,
  checklistBlock,
  linkBlock,
  contactBlock,
  videoBlock,
  toolIntroBlock,
  quizBlock,
  taskBlock,
  milestoneBlock,
  eventBlock,
  faqBlock,
  quoteBlock,
  resourceListBlock,
]
