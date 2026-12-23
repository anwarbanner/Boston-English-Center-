import { Mail } from 'lucide-react'
import { useRef, useState } from 'react'
import { useStoredState } from '../../hooks/useStoredState'
import { downloadText } from '../../lib/download'
import { countWords } from '../../lib/text'
import type { SlideOf } from '../../types/lesson'
import { Button } from '../ui/Button'
import { SlideHeading } from '../ui/SlideHeading'
import { WordCounter } from './WordCounter'

const RECIPIENT = 'Restaurant Manager'

interface Draft {
  subject: string
  body: string
  checked: boolean[]
}

function insertAtCursor(field: HTMLTextAreaElement | null, value: string, text: string) {
  const start = field?.selectionStart ?? value.length
  const end = field?.selectionEnd ?? value.length
  const before = value.slice(0, start)
  const spacer = before && !/\s$/.test(before) ? ' ' : ''
  const inserted = before + spacer + text
  return { value: inserted + value.slice(end), caret: inserted.length }
}

export function WritingActivity({ slide }: { slide: SlideOf<'writing'> }) {
  const emptyDraft: Draft = { subject: '', body: '', checked: slide.include.map(() => false) }
  const [draft, setDraft] = useStoredState<Draft>(`writing:${slide.id}`, emptyDraft)
  const [copied, setCopied] = useState(false)
  const bodyRef = useRef<HTMLTextAreaElement>(null)
  const { subject, body, checked } = draft

  const update = (changes: Partial<Draft>) => setDraft((prev) => ({ ...prev, ...changes }))
  const email = `To: ${RECIPIENT}\nSubject: ${subject}\n\n${body}`

  const addStarter = (starter: string) => {
    const field = bodyRef.current
    const next = insertAtCursor(field, body, starter.replace(/…$/, ' '))
    update({ body: next.value })
    requestAnimationFrame(() => {
      field?.focus()
      field?.setSelectionRange(next.caret, next.caret)
    })
  }

  const copy = async () => {
    await navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section aria-label="Instructions" className="space-y-4 rounded-3xl border border-line bg-card p-5">
          <p className="font-semibold">{slide.task}</p>

          <div>
            <h3 className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">Include</h3>
            <ul className="space-y-1.5">
              {slide.include.map((item, i) => (
                <li key={item}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-body px-3 py-2 text-sm font-semibold">
                    <input
                      type="checkbox"
                      className="size-4 accent-brand"
                      checked={checked[i] ?? false}
                      onChange={() => update({ checked: checked.map((c, j) => (j === i ? !c : c)) })}
                    />
                    <span className={checked[i] ? 'text-muted line-through' : ''}>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-xl bg-brand/10 px-3 py-2 text-sm font-bold text-brand dark:text-indigo-300">
            Use {slide.minWords}–{slide.maxWords} words.
          </p>

          <div>
            <h3 className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">
              You can use these expressions <span className="font-semibold normal-case">(tap to add)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {slide.starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => addStarter(starter)}
                  className="rounded-full border border-brand/30 bg-card px-3 py-1.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white dark:text-indigo-300"
                >
                  + {starter}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Your email" className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card">
          <div className="flex items-center gap-2 bg-brand px-5 py-3 text-white">
            <Mail size={20} aria-hidden />
            <span className="font-bold">New email</span>
          </div>
          <div className="flex items-center gap-3 border-b border-line px-5 py-2.5 text-sm">
            <span className="w-16 font-bold text-muted">To</span>
            <span className="rounded-full bg-body px-3 py-1 font-semibold">{RECIPIENT}</span>
          </div>
          <label className="flex items-center gap-3 border-b border-line px-5 py-2.5 text-sm">
            <span className="w-16 font-bold text-muted">Subject</span>
            <input
              value={subject}
              onChange={(e) => update({ subject: e.target.value })}
              placeholder="Complaint about my visit"
              className="min-w-0 flex-1 bg-transparent font-semibold outline-none placeholder:text-muted/60"
            />
          </label>
          <textarea
            ref={bodyRef}
            value={body}
            onChange={(e) => update({ body: e.target.value })}
            aria-label="Email text"
            placeholder={'Dear Manager,\n\nI visited your restaurant on…'}
            className="min-h-64 flex-1 resize-y bg-transparent px-5 py-4 leading-relaxed outline-none placeholder:text-muted/60"
          />
          <div className="border-t border-line px-5 py-3">
            <WordCounter words={countWords(body)} min={slide.minWords} max={slide.maxWords} />
            <div className="mt-3 flex flex-wrap justify-end gap-2">
              <Button variant="secondary" onClick={() => setDraft(emptyDraft)} disabled={!body && !subject}>
                Clear
              </Button>
              <Button variant="secondary" onClick={() => downloadText('complaint-email.txt', email)} disabled={!body}>
                Download
              </Button>
              <Button onClick={copy} disabled={!body}>
                {copied ? 'Copied!' : 'Copy email'}
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
