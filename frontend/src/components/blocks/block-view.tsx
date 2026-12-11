import {PortableText} from 'next-sanity'
import type {ReactNode} from 'react'
import {blockItemId, checklistItemId} from '@/lib/progress/items'
import {dayToDate, formatShortDate, safeUrl} from '@/lib/format'
import type {OnboardingDetail} from '@/sanity/lib/onboardings'
import {
  IconBook,
  IconCalendar,
  IconCheck,
  IconClock,
  IconDoc,
  IconExternal,
  IconFlag,
  IconMail,
  IconPin,
  IconPlay,
  IconPlus,
  IconQuestion,
  IconQuote,
  IconTarget,
  IconTool,
  IconUser,
} from '../ui/icons'
import {Avatar, Badge} from '../ui/primitives'
import {ChecklistItems, DoneToggle, Quiz} from './interactive'

type Module = NonNullable<OnboardingDetail['modules']>[number]
export type Block = NonNullable<Module['blocks']>[number]
export type PersonRef = {_id: string; name: string | null; email: string | null; roleName: string | null} | null

type Context = {moduleKey: string; startDate: string | null}

/** Rendert einen Block nach Typ (APP-04, ENT-25). Unbekannte Typen werden ausgelassen. */
export function BlockView({block, context}: {block: Block; context: Context}) {
  switch (block._type) {
    case 'textBlock':
      return (
        <BlockFrame>
          {block.heading && <h4 className="text-lg font-medium text-ink">{block.heading}</h4>}
          {block.body && (
            <div className="mt-2 space-y-3 text-ink-muted [&_h3]:mt-4 [&_h3]:font-medium [&_h3]:text-ink [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
              <PortableText
                value={block.body}
                components={{
                  marks: {
                    link: ({value, children}) => {
                      const href = safeUrl(value?.href)
                      return href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                          {children}
                          <span className="sr-only"> (öffnet in neuem Tab)</span>
                        </a>
                      ) : (
                        <>{children}</>
                      )
                    },
                  },
                }}
              />
            </div>
          )}
        </BlockFrame>
      )

    case 'checklistBlock': {
      const items = (block.items ?? [])
        .filter((item): item is string => typeof item === 'string' && item.length > 0)
        .map((text) => ({id: checklistItemId(context.moduleKey, block._key, text), text}))
      return (
        <BlockFrame>
          <BlockHeading icon={<IconCheck />} label="Checkliste">
            {block.title}
          </BlockHeading>
          <ChecklistItems items={items} />
          <p className="mt-3 text-sm text-ink-subtle">Dein Stand wird in deinem Konto gespeichert und ist nur für dich sichtbar.</p>
        </BlockFrame>
      )
    }

    case 'linkBlock': {
      const href = safeUrl(block.url)
      if (!href) return null
      return <ExternalCard href={href} title={block.title} description={block.description} icon={<IconExternal />} />
    }

    case 'contactBlock':
      return (
        <BlockFrame tone="surface">
          <p className="text-sm text-ink-muted">{block.reason}</p>
          <PersonLine person={block.person} relation={block.relation} />
        </BlockFrame>
      )

    case 'videoBlock': {
      const href = safeUrl(block.url)
      return (
        <BlockFrame tone="dark">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="nv-transition group relative flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl nv-gradient sm:w-56"
              >
                <span className="nv-transition inline-flex size-14 items-center justify-center rounded-full bg-on-night text-night shadow-[var(--shadow-ring)] group-hover:scale-105">
                  <IconPlay size={22} />
                </span>
                <span className="sr-only">Video «{block.title}» abspielen (öffnet in neuem Tab)</span>
              </a>
            ) : null}
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm text-ink-on-dark-muted">
                <IconPlay size={14} /> Video{block.durationMinutes ? ` · ${block.durationMinutes} Min.` : ''}
              </p>
              <h4 className="font-display mt-1 text-[1.5rem] text-on-night">{block.title}</h4>
              {block.description && <p className="mt-2 text-ink-on-dark-muted">{block.description}</p>}
            </div>
          </div>
          {block.transcript && (
            <details className="group mt-5 rounded-2xl bg-on-night/5 px-4">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-sm font-medium text-on-night">
                Transkript lesen
                <IconPlus className="transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-4 text-sm leading-relaxed whitespace-pre-line text-ink-on-dark-muted">{block.transcript}</p>
            </details>
          )}
        </BlockFrame>
      )
    }

    case 'toolIntroBlock': {
      const href = safeUrl(block.url)
      return (
        <BlockFrame>
          <BlockHeading icon={<IconTool />} label="Tool-Einführung">
            {block.toolName}
          </BlockHeading>
          {block.purpose && <p className="mt-2 text-ink-muted">{block.purpose}</p>}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {block.access && (
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-sm font-medium text-ink">So bekommst du Zugang</p>
                <p className="mt-1 text-sm text-ink-muted">{block.access}</p>
              </div>
            )}
            {block.firstSteps && block.firstSteps.length > 0 && (
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-sm font-medium text-ink">Erste Schritte</p>
                <ol className="mt-2 grid gap-2 text-sm text-ink-muted">
                  {block.firstSteps.map((step, index) => (
                    <li key={index} className="flex gap-2.5">
                      <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-on-night text-xs font-medium text-night">
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline">
                {block.toolName} öffnen <IconExternal size={16} />
                <span className="sr-only">(öffnet in neuem Tab)</span>
              </a>
            )}
            {block.contact?.name && (
              <p className="text-sm text-ink-muted">
                Fragen? <span className="font-medium text-ink">{block.contact.name}</span>
                {block.contact.roleName ? `, ${block.contact.roleName}` : ''}
              </p>
            )}
          </div>
        </BlockFrame>
      )
    }

    case 'quizBlock': {
      const questions = (block.questions ?? []).filter((q) => q.options && q.options.length > 1)
      if (questions.length === 0) return null
      return (
        <BlockFrame tone="surface">
          <BlockHeading icon={<IconQuestion />} label="Wissenscheck">
            {block.title}
          </BlockHeading>
          {block.intro && <p className="mt-2 text-ink-muted">{block.intro}</p>}
          <Quiz id={blockItemId(context.moduleKey, block._key)} questions={questions} />
        </BlockFrame>
      )
    }

    case 'taskBlock': {
      const due = dayToDate(context.startDate, block.dueDay)
      return (
        <BlockFrame accent>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <BlockHeading icon={<IconFlag />} label="Dein Task">
              {block.title}
            </BlockHeading>
            {block.dueDay ? (
              <Badge tone="warm" icon={<IconCalendar size={14} />}>
                bis Tag {block.dueDay}
                {due ? ` · ${formatShortDate(due)}` : ''}
              </Badge>
            ) : null}
          </div>
          {block.goal && <p className="mt-2 text-ink">{block.goal}</p>}
          {block.steps && block.steps.length > 0 && (
            <ol className="mt-4 grid gap-2 text-ink-muted">
              {block.steps.map((step, index) => (
                <li key={index} className="flex gap-2.5">
                  <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-strong text-xs font-medium text-ink">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          )}
          <dl className="mt-4 grid gap-3 rounded-2xl bg-surface p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink-subtle">Ergebnis</dt>
              <dd className="mt-0.5 font-medium text-ink">{block.deliverable}</dd>
            </div>
            {block.reviewer?.name && (
              <div>
                <dt className="text-ink-subtle">Besprechen mit</dt>
                <dd className="mt-0.5 font-medium text-ink">{block.reviewer.name}</dd>
              </div>
            )}
          </dl>
          <div className="mt-4">
            <DoneToggle id={blockItemId(context.moduleKey, block._key)} label="Als erledigt markieren" />
          </div>
        </BlockFrame>
      )
    }

    case 'milestoneBlock': {
      const date = dayToDate(context.startDate, block.day)
      return (
        <BlockFrame tone="dark">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-1.5 text-sm text-ink-on-dark-muted">
              <IconTarget size={16} /> Meilenstein · Tag {block.day}
              {date ? ` · ${formatShortDate(date)}` : ''}
            </p>
          </div>
          <h4 className="font-display mt-2 text-[1.625rem] text-on-night">{block.title}</h4>
          {block.description && <p className="mt-2 text-ink-on-dark-muted">{block.description}</p>}
          {block.criteria && block.criteria.length > 0 && (
            <>
              <p className="mt-5 text-sm font-medium text-on-night">Daran erkennst du, dass du es geschafft hast</p>
              <ul className="mt-2 grid gap-2">
                {block.criteria.map((criterion, index) => (
                  <li key={index} className="flex gap-2.5 text-ink-on-dark-muted">
                    <IconCheck size={18} className="mt-0.5 shrink-0 text-on-night" />
                    {criterion}
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <DoneToggle id={blockItemId(context.moduleKey, block._key)} label="Meilenstein erreicht" tone="dark" />
            {block.checkInWith?.name && <p className="text-sm text-ink-on-dark-muted">Gespräch mit {block.checkInWith.name}</p>}
          </div>
        </BlockFrame>
      )
    }

    case 'eventBlock': {
      const date = dayToDate(context.startDate, block.day)
      return (
        <BlockFrame>
          <div className="flex gap-4">
            <DateTile date={date} day={block.day} />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-ink-subtle">Termin</p>
              <h4 className="text-lg font-medium text-ink">{block.title}</h4>
              <ul className="mt-2 grid gap-1.5 text-sm text-ink-muted">
                {(block.startTime || block.durationMinutes) && (
                  <li className="flex items-center gap-2">
                    <IconClock size={16} />
                    {block.startTime ? `${block.startTime} Uhr` : ''}
                    {block.durationMinutes ? `${block.startTime ? ' · ' : ''}${formatDuration(block.durationMinutes)}` : ''}
                  </li>
                )}
                {block.location && (
                  <li className="flex items-center gap-2">
                    <IconPin size={16} /> {block.location}
                  </li>
                )}
                {block.host?.name && (
                  <li className="flex items-center gap-2">
                    <IconUser size={16} /> mit {block.host.name}
                  </li>
                )}
              </ul>
            </div>
          </div>
          {block.description && <p className="mt-4 text-ink-muted">{block.description}</p>}
          {block.bring && block.bring.length > 0 && (
            <div className="mt-4 rounded-2xl bg-surface p-4">
              <p className="text-sm font-medium text-ink">Mitbringen</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                {block.bring.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </BlockFrame>
      )
    }

    case 'faqBlock':
      return (
        <BlockFrame tone="surface">
          <BlockHeading icon={<IconQuestion />} label="FAQ">
            {block.title || 'Häufige Fragen'}
          </BlockHeading>
          <div className="mt-4 grid gap-2">
            {block.items?.map((item) => (
              <details key={item._key} className="group rounded-2xl bg-card px-4 sm:px-5">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 font-medium text-ink">
                  {item.question}
                  <IconPlus className="shrink-0 text-ink-muted transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-4 text-ink-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </BlockFrame>
      )

    case 'quoteBlock':
      return (
        <figure className="relative overflow-hidden rounded-[var(--radius-card)] nv-gradient p-6 sm:p-8">
          {block.value && (
            <p className="inline-flex items-center gap-1.5 rounded-full bg-card/70 px-3 py-1 text-sm font-medium text-ink">
              <IconQuote size={14} /> {block.value}
            </p>
          )}
          <blockquote className="font-display mt-4 text-[1.5rem] text-ink sm:text-[1.875rem]">«{block.quote}»</blockquote>
          <figcaption className="mt-4 flex items-center gap-3 text-sm text-ink-muted">
            <Avatar name={block.author} size="sm" />
            <span>
              <span className="font-medium text-ink">{block.author}</span>
              {block.authorRole ? `, ${block.authorRole}` : ''}
            </span>
          </figcaption>
        </figure>
      )

    case 'resourceListBlock':
      return (
        <BlockFrame>
          <BlockHeading icon={<IconBook />} label="Ressourcen">
            {block.title}
          </BlockHeading>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {block.items?.map((item) => {
              const href = safeUrl(item.url)
              if (!href) return null
              return (
                <li key={item._key}>
                  <ExternalCard href={href} title={item.title} description={item.description} icon={<ResourceIcon kind={item.kind} />} compact />
                </li>
              )
            })}
          </ul>
        </BlockFrame>
      )

    default:
      return null
  }
}

function BlockFrame({
  children,
  tone = 'plain',
  accent = false,
}: {
  children: ReactNode
  tone?: 'plain' | 'surface' | 'dark'
  accent?: boolean
}) {
  const tones = {
    plain: 'border border-line bg-card',
    surface: 'bg-surface',
    dark: 'on-dark nv-gradient-dark text-on-night',
  }
  return (
    <div className={`rounded-[var(--radius-card)] p-5 sm:p-6 ${tones[tone]} ${accent ? 'border-l-4 border-l-warm' : ''}`}>
      {children}
    </div>
  )
}

function BlockHeading({icon, label, children}: {icon: ReactNode; label: string; children: ReactNode}) {
  return (
    <div>
      <p className="inline-flex items-center gap-1.5 text-sm text-ink-subtle">
        {icon}
        {label}
      </p>
      <h4 className="mt-1 text-lg font-medium text-ink">{children}</h4>
    </div>
  )
}

function ExternalCard({
  href,
  title,
  description,
  icon,
  compact = false,
}: {
  href: string
  title: string | null
  description: string | null
  icon: ReactNode
  compact?: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`nv-transition group flex h-full items-start gap-3 rounded-2xl border border-line bg-card hover:border-ink ${compact ? 'p-3.5' : 'p-4 sm:p-5'}`}
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 font-medium text-ink">
          {title}
          <IconExternal size={14} className="text-ink-subtle group-hover:text-ink" />
          <span className="sr-only">(öffnet in neuem Tab)</span>
        </span>
        {description && <span className="mt-0.5 block text-sm text-ink-muted">{description}</span>}
      </span>
    </a>
  )
}

function ResourceIcon({kind}: {kind: string | null}) {
  switch (kind) {
    case 'video':
      return <IconPlay />
    case 'tool':
      return <IconTool />
    case 'kurs':
      return <IconTarget />
    case 'dokument':
      return <IconDoc />
    default:
      return <IconBook />
  }
}

const RELATION_LABEL: Record<string, string> = {
  buddy: 'Buddy',
  fuehrung: 'Führungskraft',
  fachlich: 'Fachlich',
  support: 'Support',
}

export function PersonLine({person, relation}: {person: PersonRef; relation?: string | null}) {
  if (!person?.name) return null
  return (
    <div className="mt-3 flex items-center gap-3">
      <Avatar name={person.name} />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 font-medium text-ink">
          {person.name}
          {relation && RELATION_LABEL[relation] && <Badge tone="accent">{RELATION_LABEL[relation]}</Badge>}
        </p>
        {person.roleName && <p className="text-sm text-ink-muted">{person.roleName}</p>}
        {person.email && (
          <a href={`mailto:${person.email}`} className="mt-0.5 inline-flex min-h-11 items-center gap-1.5 text-sm break-all text-accent underline-offset-4 hover:underline sm:min-h-0">
            <IconMail size={15} /> {person.email}
          </a>
        )}
      </div>
    </div>
  )
}

export function DateTile({date, day}: {date: string | null; day: number | null}) {
  const parsed = date ? new Date(`${date}T00:00:00Z`) : null
  return (
    <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-ink py-2.5 text-canvas">
      {parsed ? (
        <>
          <span className="text-xs uppercase tracking-wide text-canvas/70">
            {new Intl.DateTimeFormat('de-CH', {month: 'short', timeZone: 'UTC'}).format(parsed)}
          </span>
          <span className="font-display text-[1.75rem] leading-none">{parsed.getUTCDate()}</span>
        </>
      ) : (
        <>
          <span className="text-xs text-canvas/70">Tag</span>
          <span className="font-display text-[1.75rem] leading-none">{day ?? '–'}</span>
        </>
      )}
    </div>
  )
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} Min.`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} Std. ${rest} Min.` : `${hours} Std.`
}
