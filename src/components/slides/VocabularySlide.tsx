import { ChevronDown, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { useSpeech } from '../../hooks/useSpeech'
import type { SlideOf, Word } from '../../types/lesson'
import { PhotoCredit } from '../ui/PhotoCredit'
import { SlideHeading } from '../ui/SlideHeading'

const toggled = (set: Set<number>, i: number) => {
  const next = new Set(set)
  if (next.has(i)) next.delete(i)
  else next.add(i)
  return next
}

export function VocabularySlide({ slide }: { slide: SlideOf<'vocabulary'> }) {
  const { speak } = useSpeech()
  const [open, setOpen] = useState<Set<number>>(new Set())
  const [seen, setSeen] = useState<Set<number>>(new Set())

  const toggle = (i: number) => {
    if (!open.has(i)) {
      speak(slide.words[i].word)
      setSeen((prev) => new Set(prev).add(i))
    }
    setOpen(toggled(open, i))
  }

  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <p className="-mt-3 mb-5 text-center text-sm font-semibold text-muted">
        Tap a card to listen · {seen.size} / {slide.words.length} explored
      </p>
      <ul className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {slide.words.map((word, i) => (
          <li key={word.word}>
            <WordCard word={word} open={open.has(i)} seen={seen.has(i)} onToggle={() => toggle(i)} onSpeak={speak} />
          </li>
        ))}
      </ul>
    </>
  )
}

interface CardProps {
  word: Word
  open: boolean
  seen: boolean
  onToggle: () => void
  onSpeak: (text: string) => void
}

function WordCard({ word, open, seen, onToggle, onSpeak }: CardProps) {
  return (
    <article
      className={`overflow-hidden rounded-[1.4rem] border bg-card shadow-sm transition duration-200 ${
        open ? 'border-brand/50 shadow-lg shadow-brand/10' : 'border-line hover:-translate-y-0.5 hover:shadow-md'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group block w-full text-left focus-visible:ring-4 focus-visible:ring-brand/30 focus-visible:outline-none"
      >
        <div className="relative aspect-[5/4] overflow-hidden bg-body">
          {word.photo && (
            <img
              src={word.photo.src}
              alt={word.photo.alt ?? word.word}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          )}
          {seen && (
            <span
              aria-label="Explored"
              className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-brand text-xs font-bold text-white shadow"
            >
              ✓
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <span className="text-sm leading-tight font-extrabold sm:text-base">{word.word}</span>
          <ChevronDown
            size={18}
            aria-hidden
            className={`shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180 text-brand' : ''}`}
          />
        </div>
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden" inert={!open}>
          <div className="space-y-2.5 border-t border-line p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-muted">{word.meaning}</p>
              <button
                type="button"
                aria-label={`Listen to: ${word.word}`}
                onClick={() => onSpeak(word.word)}
                className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-blue-600 to-brand text-white transition hover:brightness-110"
              >
                <Volume2 size={15} aria-hidden />
              </button>
            </div>
            {word.example && (
              <button
                type="button"
                onClick={() => onSpeak(word.example!)}
                className="flex w-full items-start gap-2 rounded-xl border border-indigo-200 bg-indigo-50 p-2.5 text-left text-sm transition hover:bg-indigo-100 dark:border-indigo-400/20 dark:bg-indigo-950/40 dark:hover:bg-indigo-950/60"
              >
                <Volume2 size={14} aria-hidden className="mt-0.5 shrink-0 text-brand dark:text-indigo-300" />
                <span className="font-semibold italic">“{word.example}”</span>
              </button>
            )}
            {word.photo && <PhotoCredit photo={word.photo} />}
          </div>
        </div>
      </div>
    </article>
  )
}
