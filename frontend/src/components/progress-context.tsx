'use client'

import {createContext, useCallback, useContext, useMemo, useState, useTransition} from 'react'
import {setItemDone} from '@/app/actions/progress'
import {ProgressBar} from './ui/progress'

type ProgressContextValue = {
  isDone: (id: string) => boolean
  setDone: (id: string, done: boolean) => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

/**
 * Hält den abgehakten Stand eines Onboardings im Browser und speichert jede Änderung
 * per Server Action in Clerk (ENT-26). Die Anzeige reagiert sofort, bei einem Fehler wird
 * die Änderung zurückgenommen und eine Meldung angesagt (UX-04, A11Y-04).
 */
export function ProgressProvider({
  onboardingId,
  initialDone,
  children,
}: {
  onboardingId: string
  initialDone: string[]
  children: React.ReactNode
}) {
  const [done, setDoneState] = useState(() => new Set(initialDone))
  const [message, setMessage] = useState<{text: string; error: boolean} | null>(null)
  const [, startTransition] = useTransition()

  const setDone = useCallback(
    (id: string, value: boolean) => {
      setDoneState((previous) => {
        const next = new Set(previous)
        if (value) next.add(id)
        else next.delete(id)
        return next
      })
      startTransition(async () => {
        let result: Awaited<ReturnType<typeof setItemDone>>
        try {
          result = await setItemDone(onboardingId, id, value)
        } catch {
          result = {ok: false, message: 'Der Stand konnte nicht gespeichert werden. Prüfe deine Verbindung.'}
        }
        if (result.ok) {
          setMessage({text: value ? 'Gespeichert: erledigt.' : 'Gespeichert: wieder offen.', error: false})
        } else {
          setDoneState((previous) => {
            const next = new Set(previous)
            if (value) next.delete(id)
            else next.add(id)
            return next
          })
          setMessage({text: result.message, error: true})
        }
      })
    },
    [onboardingId],
  )

  const value = useMemo(() => ({isDone: (id: string) => done.has(id), setDone}), [done, setDone])

  return (
    <ProgressContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-full px-5 py-3 text-center text-sm shadow-[var(--shadow-float)] transition-opacity sm:bottom-6 ${
          message ? 'opacity-100' : 'opacity-0'
        } ${message?.error ? 'bg-danger text-canvas' : 'bg-ink text-canvas'}`}
      >
        {message?.text}
      </div>
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress nur innerhalb von ProgressProvider')
  return context
}

/** Fortschritt einer Liste von IDs, live aus dem Kontext */
export function LiveProgress({ids, label, tone}: {ids: string[]; label: string; tone?: 'light' | 'dark'}) {
  const {isDone} = useProgress()
  const doneCount = ids.filter((id) => isDone(id)).length
  return <ProgressBar done={doneCount} total={ids.length} label={label} tone={tone} />
}
