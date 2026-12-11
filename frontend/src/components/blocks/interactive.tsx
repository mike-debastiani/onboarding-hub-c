'use client'

import {useId, useState} from 'react'
import {useProgress} from '../progress-context'
import {IconCheck, IconClose} from '../ui/icons'
import {buttonClass} from '../ui/primitives'

/**
 * Echte Checkboxen mit Label (A11Y-02, A11Y-04). Abgehakt ist zusätzlich durch
 * Durchstreichen und das Wort «erledigt» erkennbar, nicht nur durch Farbe (A11Y-03).
 */
export function ChecklistItems({items}: {items: {id: string; text: string}[]}) {
  const {isDone, setDone} = useProgress()
  return (
    <ul className="mt-3 grid gap-2">
      {items.map((item) => {
        const checked = isDone(item.id)
        const inputId = `cb-${item.id}`
        return (
          <li key={item.id}>
            <label
              htmlFor={inputId}
              className={`nv-transition flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 ${
                checked ? 'border-accent/30 bg-accent-soft' : 'border-line bg-card hover:border-line-strong'
              }`}
            >
              <input
                id={inputId}
                type="checkbox"
                checked={checked}
                onChange={(event) => setDone(item.id, event.target.checked)}
                className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-accent"
              />
              <span className={checked ? 'text-ink-muted line-through decoration-1' : 'text-ink'}>
                {item.text}
                {checked && <span className="sr-only"> (erledigt)</span>}
              </span>
            </label>
          </li>
        )
      })}
    </ul>
  )
}

/** Abschluss für Task und Meilenstein: Checkbox mit eigenem Text */
export function DoneToggle({id, label, tone = 'light'}: {id: string; label: string; tone?: 'light' | 'dark'}) {
  const {isDone, setDone} = useProgress()
  const checked = isDone(id)
  const inputId = `done-${id}`
  const base =
    tone === 'dark'
      ? checked
        ? 'border-on-night bg-on-night text-night'
        : 'border-on-night/30 text-on-night hover:border-on-night'
      : checked
        ? 'border-accent bg-accent text-canvas'
        : 'border-line-strong bg-card text-ink hover:border-ink'
  return (
    <label
      htmlFor={inputId}
      className={`nv-transition inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm font-medium ${base}`}
    >
      <input
        id={inputId}
        type="checkbox"
        checked={checked}
        onChange={(event) => setDone(id, event.target.checked)}
        className="size-4 cursor-pointer accent-accent"
      />
      {checked ? 'Erledigt' : label}
    </label>
  )
}

type Question = {
  _key: string
  question: string | null
  explanation: string | null
  options: {_key: string; text: string | null; correct: boolean | null}[] | null
}

/**
 * Selbsttest (Retrieval Practice, siehe docs/research/onboarding-content.md).
 * fieldset/legend und Radio-Buttons, Rückmeldung als Text und Icon. Antworten werden
 * nicht gespeichert, nur «bestanden» als Fortschritt (ENT-26).
 */
export function Quiz({id, questions}: {id: string; questions: Question[]}) {
  const {isDone, setDone} = useProgress()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)
  const formId = useId()
  const passedBefore = isDone(id)

  const results = questions.map((question) => {
    const chosen = question.options?.find((option) => option._key === answers[question._key])
    return {question, chosen, correct: chosen?.correct === true}
  })
  const allAnswered = questions.every((question) => answers[question._key])
  const correctCount = results.filter((result) => result.correct).length

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setChecked(true)
        if (correctCount === questions.length && !passedBefore) setDone(id, true)
      }}
      className="mt-4 grid gap-4"
    >
      {passedBefore && !checked && (
        <p className="inline-flex items-center gap-2 text-sm font-medium text-accent-strong">
          <IconCheck /> Bereits bestanden. Du kannst das Quiz jederzeit wiederholen.
        </p>
      )}
      {questions.map((question, index) => {
        const result = results[index]
        return (
          <fieldset key={question._key} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
            <legend className="sr-only">
              Frage {index + 1} von {questions.length}
            </legend>
            <p className="text-sm text-ink-subtle" aria-hidden="true">
              Frage {index + 1} von {questions.length}
            </p>
            <p className="mt-1 font-medium text-ink">{question.question}</p>
            <div className="mt-3 grid gap-2">
              {question.options?.map((option) => {
                const optionId = `${formId}-${question._key}-${option._key}`
                const selected = answers[question._key] === option._key
                const showRight = checked && option.correct
                const showWrong = checked && selected && !option.correct
                return (
                  <label
                    key={option._key}
                    htmlFor={optionId}
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[0.95rem] ${
                      showRight
                        ? 'border-accent bg-accent-soft'
                        : showWrong
                          ? 'border-danger bg-danger-soft'
                          : selected
                            ? 'border-ink'
                            : 'border-line hover:border-line-strong'
                    }`}
                  >
                    <input
                      id={optionId}
                      type="radio"
                      name={`${formId}-${question._key}`}
                      value={option._key}
                      checked={selected}
                      disabled={checked}
                      onChange={() => setAnswers((previous) => ({...previous, [question._key]: option._key}))}
                      className="size-4 accent-ink"
                    />
                    <span className="flex-1">{option.text}</span>
                    {showRight && (
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong">
                        <IconCheck size={16} /> richtig
                      </span>
                    )}
                    {showWrong && (
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-danger">
                        <IconClose size={16} /> nicht richtig
                      </span>
                    )}
                  </label>
                )
              })}
            </div>
            {checked && question.explanation && (
              <p className="mt-3 rounded-xl bg-surface px-3.5 py-2.5 text-sm text-ink-muted">
                <span className="font-medium text-ink">{result.correct ? 'Genau. ' : 'Gut zu wissen: '}</span>
                {question.explanation}
              </p>
            )}
          </fieldset>
        )
      })}

      <div role="status" aria-live="polite" className="text-sm font-medium">
        {checked &&
          (correctCount === questions.length
            ? `Alle ${questions.length} Antworten richtig. Bestanden!`
            : `${correctCount} von ${questions.length} richtig. Lies die Erklärungen und versuche es nochmals.`)}
      </div>

      <div className="flex flex-wrap gap-3">
        {!checked ? (
          <button type="submit" disabled={!allAnswered} className={buttonClass('primary')}>
            Antworten prüfen
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setChecked(false)
              setAnswers({})
            }}
            className={buttonClass('secondary')}
          >
            Nochmals versuchen
          </button>
        )}
        {!checked && !allAnswered && <p className="self-center text-sm text-ink-subtle">Beantworte alle Fragen, um zu prüfen.</p>}
      </div>
    </form>
  )
}
