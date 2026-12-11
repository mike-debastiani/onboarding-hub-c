'use client'

import {useRouter} from 'next/navigation'
import {useState, useTransition} from 'react'
import {resetMyProgress} from '@/app/actions/progress'
import {buttonClass} from '@/components/ui/primitives'

/** Fortschritt löschen (PRI-01). Zweistufig, damit nichts versehentlich verloren geht. */
export function ResetProgress({disabled}: {disabled: boolean}) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  return (
    <div>
      {!confirming ? (
        <button type="button" disabled={disabled} onClick={() => setConfirming(true)} className={buttonClass('secondary')}>
          Gespeicherten Fortschritt löschen
        </button>
      ) : (
        <div className="rounded-2xl border border-danger/30 bg-white p-4">
          <p className="text-sm text-ink">Alle Häkchen in allen Onboardings werden gelöscht. Das lässt sich nicht rückgängig machen.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  const result = await resetMyProgress()
                  setMessage(result.ok ? 'Dein Fortschritt wurde gelöscht.' : result.message)
                  setConfirming(false)
                  if (result.ok) router.refresh()
                })
              }
              className={buttonClass('primary', '!bg-danger hover:!bg-red-800')}
            >
              {pending ? 'Wird gelöscht …' : 'Ja, löschen'}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className={buttonClass('ghost')}>
              Abbrechen
            </button>
          </div>
        </div>
      )}
      <p role="status" aria-live="polite" className="mt-3 text-sm text-ink-muted">
        {message}
      </p>
    </div>
  )
}
