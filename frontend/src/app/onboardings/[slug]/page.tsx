import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {PortableText} from 'next-sanity'
import {AppHeader, PageShell} from '@/components/app-header'
import {UnassignedNotice} from '@/components/states'
import {getViewer} from '@/lib/auth/viewer'
import {CATEGORIES, formatDate, safeUrl, TIMINGS} from '@/lib/format'
import {getMyOnboarding} from '@/sanity/lib/onboardings'
import type {VISIBLE_ONBOARDING_BY_SLUG_QUERY_RESULT} from '@/sanity/types'

// Titel bewusst generisch: Der Titel eines fremden Onboardings darf nicht über Metadaten durchsickern.
export const metadata: Metadata = {title: 'Onboarding'}

type Onboarding = NonNullable<VISIBLE_ONBOARDING_BY_SLUG_QUERY_RESULT>
type Module = NonNullable<Onboarding['modules']>[number]
type Block = NonNullable<Module['blocks']>[number]
type Contact = {name: string | null; email: string | null; roleName: string | null} | null

/*
 * Blockierende Route statt Streaming: Die Berechtigung wird geprüft, bevor der erste Byte
 * gesendet wird. Nur so liefert ein fremdes Onboarding echten HTTP-Status 404 (SEC-02).
 */
export const instant = false

/** Detail nach Zeitabschnitten (APP-04) mit Ansprechpersonen (APP-05). */
export default async function OnboardingPage({params}: PageProps<'/onboardings/[slug]'>) {
  const {slug} = await params
  const result = await getViewer()
  if (result.status !== 'assigned') return <UnassignedNotice />

  // Berechtigung wird in der Abfrage erneut geprüft (SEC-02). Fremd oder unbekannt → 404 ohne Inhalt.
  const onboarding = await getMyOnboarding(slug)
  if (!onboarding) notFound()

  const start = formatDate(onboarding.startDate)
  const sections: {value: string; label: string; modules: Module[]}[] = TIMINGS.map((timing) => ({
    ...timing,
    modules: (onboarding.modules ?? []).filter((module) => module.timing === timing.value),
  })).filter((section) => section.modules.length > 0)
  const withoutTiming = (onboarding.modules ?? []).filter((m) => !TIMINGS.some((t) => t.value === m.timing))
  if (withoutTiming.length > 0) sections.push({value: 'weitere', label: 'Weitere Module', modules: withoutTiming})

  return (
    <>
      <AppHeader name={result.viewer.name} />
      <PageShell>
        <Link href="/" className="text-sm text-zinc-600 underline-offset-4 hover:underline">
          ← Meine Onboardings
        </Link>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">{onboarding.title}</h1>
        {onboarding.summary && <p className="mt-2 text-zinc-700">{onboarding.summary}</p>}
        {start && <p className="mt-2 text-sm text-zinc-500">Start am {start}</p>}

        {onboarding.contactPerson && (
          <section aria-labelledby="buddy" className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <h2 id="buddy" className="text-sm font-medium text-emerald-900">
              Deine Ansprechperson
            </h2>
            <ContactCard contact={onboarding.contactPerson} />
          </section>
        )}

        {sections.length > 0 && (
          <nav aria-label="Zeitabschnitte" className="-mx-4 mt-8 overflow-x-auto px-4">
            <ol className="flex gap-2 text-sm">
              {sections.map((section) => (
                <li key={section.label}>
                  <a
                    href={`#${section.value}`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-zinc-300 px-4 text-zinc-700 hover:border-emerald-700"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-6 space-y-10">
          {sections.map((section) => (
            <section key={section.label} id={section.value} aria-labelledby={`h-${section.label}`} className="scroll-mt-4">
              <h2 id={`h-${section.label}`} className="text-xl font-semibold text-zinc-900">
                {section.label}
              </h2>
              <div className="mt-4 space-y-6">
                {section.modules.map((module) => (
                  <ModuleCard key={module._key} module={module} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </PageShell>
    </>
  )
}

function ModuleCard({module}: {module: Module}) {
  const category = module.category ? CATEGORIES[module.category] : undefined
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
      {category && (
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-emerald-800">{category}</p>
      )}
      <h3 className="text-lg font-semibold text-zinc-900">{module.title}</h3>
      {module.goal && (
        <p className="mt-1 text-zinc-700">
          <span className="font-medium">Ziel: </span>
          {module.goal}
        </p>
      )}
      <div className="mt-4 space-y-5">
        {module.blocks?.map((block) => (
          <BlockView key={block._key} block={block} />
        ))}
      </div>
    </article>
  )
}

function BlockView({block}: {block: Block}) {
  switch (block._type) {
    case 'textBlock':
      return (
        <div className="space-y-2 text-zinc-800 [&_h3]:mt-3 [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
          {block.heading && <h4 className="font-semibold text-zinc-900">{block.heading}</h4>}
          {block.body && (
            <PortableText
              value={block.body}
              components={{
                marks: {
                  link: ({value, children}) => {
                    const href = safeUrl(value?.href)
                    return href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">
                        {children}
                      </a>
                    ) : (
                      <>{children}</>
                    )
                  },
                },
              }}
            />
          )}
        </div>
      )
    case 'checklistBlock':
      return (
        <div>
          <h4 className="font-semibold text-zinc-900">{block.title}</h4>
          <ul className="mt-2 space-y-2">
            {block.items?.map((item, index) => (
              <li key={index} className="flex gap-2 text-zinc-800">
                <span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded border border-zinc-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'linkBlock': {
      const href = safeUrl(block.url)
      if (!href) return null
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-md border border-zinc-200 p-3 hover:border-emerald-700"
        >
          <span className="font-medium text-emerald-800 underline-offset-4">
            {block.title} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </span>
          {block.description && <span className="mt-1 block text-sm text-zinc-600">{block.description}</span>}
        </a>
      )
    }
    case 'contactBlock':
      return (
        <div className="rounded-md bg-zinc-50 p-3">
          <p className="text-sm font-medium text-zinc-600">{block.reason}</p>
          <ContactCard contact={block.person} />
        </div>
      )
    default:
      return null
  }
}

function ContactCard({contact}: {contact: Contact}) {
  if (!contact?.name) return null
  return (
    <div className="mt-1">
      <p className="font-semibold text-zinc-900">{contact.name}</p>
      {contact.roleName && <p className="text-sm text-zinc-600">{contact.roleName}</p>}
      {contact.email && (
        <a href={`mailto:${contact.email}`} className="mt-1 inline-flex min-h-11 items-center break-all text-emerald-800 underline">
          {contact.email}
        </a>
      )}
    </div>
  )
}
