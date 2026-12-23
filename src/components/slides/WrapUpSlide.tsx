import { MessageCircle, Plus, X } from 'lucide-react'
import { useId, useState } from 'react'
import { useStoredState } from '../../hooks/useStoredState'
import { riseDelay as delay } from '../../lib/motion'
import type { SlideOf } from '../../types/lesson'
import { PhotoCredit } from '../ui/PhotoCredit'

const sameWord = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()

function Question({ text, highlight }: { text: string; highlight?: string }) {
  const at = highlight ? text.indexOf(highlight) : -1
  if (!highlight || at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <span className="title-gradient">{highlight}</span>
      {text.slice(at + highlight.length)}
    </>
  )
}

export function WrapUpSlide({ slide }: { slide: SlideOf<'wrapUp'> }) {
  const [draft, setDraft] = useState('')
  const [words, setWords] = useStoredState<string[]>(`wrap-up:${slide.id}`, [])
  const id = useId()

  const add = (word: string) => {
    const clean = word.trim()
    if (!clean || words.some((w) => sameWord(w, clean))) return
    setWords([...words, clean])
  }

  const ideas = (slide.suggestions ?? []).filter((idea) => !words.some((w) => sameWord(w, idea)))

  return (
    <div className="grid w-full items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      {slide.photo && (
        <figure className="rise-in mx-auto w-full max-w-[380px] lg:mx-0 lg:max-w-[420px]" style={delay(0)}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card shadow-2xl shadow-slate-900/15 dark:shadow-none">
            <img src={slide.photo.src} alt={slide.photo.alt ?? ''} className="size-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/25 via-transparent to-transparent" />
          </div>
          <PhotoCredit photo={slide.photo} className="mt-2 text-center" />
        </figure>
      )}

      <div className="text-center lg:text-left">
        <p className="rise-in text-sm font-extrabold tracking-[0.2em] text-brand uppercase dark:text-indigo-300" style={delay(80)}>
          {slide.title}
        </p>
        <h2
          className="rise-in mt-3 text-3xl leading-[1.1] font-black tracking-tight text-balance sm:text-4xl lg:text-5xl"
          style={delay(160)}
        >
          <Question text={slide.question} highlight={slide.highlight} />
        </h2>
        {slide.intro && (
          <p className="rise-in mx-auto mt-4 max-w-[480px] font-bold text-muted sm:text-lg lg:mx-0" style={delay(240)}>
            {slide.intro}
          </p>
        )}

        <form
          className="rise-in mt-6 flex gap-2"
          style={delay(320)}
          onSubmit={(e) => {
            e.preventDefault()
            add(draft)
            setDraft('')
          }}
        >
          <label htmlFor={id} className="sr-only">
            Your word or expression
          </label>
          <input
            id={id}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type your word or expression"
            className="min-w-0 flex-1 rounded-2xl border border-line bg-card px-4 py-3 font-semibold outline-none placeholder:text-muted focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/20"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-brand px-4 font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark disabled:opacity-40"
          >
            <Plus size={18} aria-hidden /> Add
          </button>
        </form>

        {words.length > 0 && (
          <ul className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="Words we learnt today">
            {words.map((word) => (
              <li
                key={word}
                className="rise-in inline-flex items-center gap-1 rounded-full bg-linear-to-br from-indigo-600 to-blue-500 py-1.5 pr-1.5 pl-4 font-bold text-white shadow-md shadow-brand/20"
              >
                {word}
                <button
                  type="button"
                  aria-label={`Remove ${word}`}
                  onClick={() => setWords(words.filter((w) => w !== word))}
                  className="grid size-6 place-items-center rounded-full transition hover:bg-white/20"
                >
                  <X size={14} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}

        {ideas.length > 0 && (
          <div className="rise-in mt-4" style={delay(400)}>
            <p className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">Need ideas? Tap one</p>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {ideas.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => add(idea)}
                  className="rounded-full border border-dashed border-brand/40 px-3 py-1 text-sm font-semibold text-brand transition hover:border-solid hover:bg-brand/10 dark:text-indigo-300"
                >
                  + {idea}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          className="rise-in mx-auto mt-8 flex w-fit items-center gap-3 rounded-2xl border border-indigo-200/70 bg-indigo-50/80 px-4 py-3 text-indigo-700 lg:mx-0 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-300"
          style={delay(480)}
        >
          <span className="grid size-10 place-items-center rounded-xl bg-white/80 dark:bg-white/10">
            <MessageCircle size={20} aria-hidden />
          </span>
          <span className="font-extrabold">Let’s talk about it!</span>
        </div>

        <p className="rise-in title-gradient mt-8 text-4xl font-black sm:text-5xl" style={delay(560)}>
          {slide.closing}
        </p>
      </div>
    </div>
  )
}
