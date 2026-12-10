import {AddIcon} from '@sanity/icons/Add'
import {Button, Card, Dialog, Flex, Spinner, Stack, Text} from '@sanity/ui'
import {useCallback, useEffect, useState} from 'react'
import {type ArrayOfObjectsInputProps, insert, setIfMissing, useClient} from 'sanity'
import {apiVersion} from '../env'

/**
 * Array-Eingabe mit zusätzlichem Button «Aus Vorlage einfügen» (BLD-08).
 * Der Inhalt der Vorlage wird kopiert, nicht verlinkt: Anpassungen für eine
 * Person verändern die Vorlage nie. `basedOn` hält die Herkunft fest.
 */

type TemplateKind = 'module' | 'block'

type TemplateOption = {
  _id: string
  title: string
  description?: string
  item: Record<string, unknown>
}

// Nur publizierte Vorlagen: Drafts und geplante Versionen sind noch nicht freigegeben.
const PUBLISHED = '!(_id in path("drafts.**")) && !(_id in path("versions.**"))'

const settings = {
  module: {
    label: 'Modul aus Vorlage einfügen',
    query: `*[_type == "moduleTemplate" && ${PUBLISHED}] | order(title asc){
      _id, title, description, timing, goal, blocks
    }`,
    toOption: (doc: Record<string, unknown>): TemplateOption => ({
      _id: doc._id as string,
      title: doc.title as string,
      description: doc.description as string | undefined,
      item: {
        _type: 'module',
        title: doc.title,
        timing: doc.timing,
        goal: doc.goal,
        blocks: doc.blocks ?? [],
      },
    }),
  },
  block: {
    label: 'Block aus Vorlage einfügen',
    query: `*[_type == "blockTemplate" && ${PUBLISHED} && defined(block[0])] | order(title asc){
      _id, title, description, "block": block[0]
    }`,
    toOption: (doc: Record<string, unknown>): TemplateOption => {
      // Herkunftsfelder der Vorlage selbst nicht mitkopieren, sie werden unten neu gesetzt.
      const {basedOn: _basedOn, adapted: _adapted, ...block} = doc.block as Record<string, unknown>
      return {
        _id: doc._id as string,
        title: doc.title as string,
        description: doc.description as string | undefined,
        item: block,
      }
    },
  },
} as const

/** Neuer Array-Schlüssel. Verschachtelte Schlüssel bleiben, sie müssen nur innerhalb ihres Arrays eindeutig sein. */
function newKey() {
  return crypto.randomUUID().replaceAll('-', '').slice(0, 12)
}

export function createTemplateArrayInput(kind: TemplateKind) {
  const {label, query, toOption} = settings[kind]

  return function TemplateArrayInput(props: ArrayOfObjectsInputProps) {
    const {onChange, readOnly, renderDefault} = props
    const client = useClient({apiVersion})
    const [open, setOpen] = useState(false)
    const [options, setOptions] = useState<TemplateOption[] | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
      if (!open) return
      let cancelled = false
      setOptions(null)
      setError(null)
      client
        .fetch<Record<string, unknown>[]>(query)
        .then((docs) => !cancelled && setOptions(docs.map(toOption)))
        .catch(() => !cancelled && setError('Vorlagen konnten nicht geladen werden.'))
      return () => {
        cancelled = true
      }
    }, [open, client])

    const handleSelect = useCallback(
      (option: TemplateOption) => {
        const item = {
          ...option.item,
          _key: newKey(),
          basedOn: {_type: 'reference', _ref: option._id},
          adapted: false,
        }
        onChange([setIfMissing([]), insert([item], 'after', [-1])])
        setOpen(false)
      },
      [onChange],
    )

    return (
      <Stack gap={3}>
        {renderDefault(props)}
        {!readOnly && (
          <Button icon={AddIcon} mode="ghost" text={label} onClick={() => setOpen(true)} />
        )}
        {open && (
          <Dialog id={`template-dialog-${kind}`} header={label} onClose={() => setOpen(false)} width={1}>
            <Stack gap={2} padding={4}>
              {error && (
                <Card tone="critical" padding={3} radius={2}>
                  <Text size={1}>{error}</Text>
                </Card>
              )}
              {!options && !error && (
                <Flex justify="center" padding={4}>
                  <Spinner />
                </Flex>
              )}
              {options?.length === 0 && (
                <Text size={1} muted>
                  Es gibt noch keine publizierten Vorlagen.
                </Text>
              )}
              {options?.map((option) => (
                <Card
                  key={option._id}
                  as="button"
                  padding={3}
                  radius={2}
                  border
                  onClick={() => handleSelect(option)}
                >
                  <Stack gap={2}>
                    <Text weight="semibold">{option.title}</Text>
                    {option.description && (
                      <Text size={1} muted>
                        {option.description}
                      </Text>
                    )}
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Dialog>
        )}
      </Stack>
    )
  }
}
