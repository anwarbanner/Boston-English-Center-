import { Check, X } from 'lucide-react'
import { useState } from 'react'
import type { SlideOf } from '../../types/lesson'
import { SlideHeading } from '../ui/SlideHeading'
import { ActivityFooter } from './ActivityFooter'

const letters = 'abcdefghijklmnopqrstuvwxyz'

export function MatchActivity({ slide }: { slide: SlideOf<'match'> }) {
  const { pairs } = slide
  const right = (slide.rightOrder ?? pairs.map((p) => p.id)).map((id) => pairs.find((p) => p.id === id)!)
  const letterOf = (pairId: string) => letters[right.findIndex((p) => p.id === pairId)]

  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  const usedBy = (letter: string) => pairs.findIndex((p) => answers[p.id] === letter)
  const score = pairs.filter((p) => answers[p.id] === letterOf(p.id)).length

  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <div className="overflow-hidden rounded-3xl border border-line bg-card">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="bg-brand text-white">
              <th scope="col" className="w-1/2 px-4 py-3 text-lg font-extrabold sm:px-6">A</th>
              <th scope="col" className="w-1/2 border-l border-white/20 px-4 py-3 text-lg font-extrabold sm:px-6">B</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair, i) => {
              const chosen = answers[pair.id] ?? ''
              const correct = chosen === letterOf(pair.id)
              const definition = right[i]
              const letter = letters[i]
              const taken = usedBy(letter)
              return (
                <tr key={pair.id} className="border-t border-line align-middle">
                  <td className="px-3 py-3 sm:px-6">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-body text-sm font-bold text-muted">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1 font-bold sm:text-lg">{pair.left}</span>
                      <div className="flex items-center gap-1.5">
                        <select
                          aria-label={`Definition for ${pair.left}`}
                          value={chosen}
                          disabled={checked}
                          onChange={(e) => setAnswers((prev) => ({ ...prev, [pair.id]: e.target.value }))}
                          className={`h-10 w-16 rounded-xl border-2 bg-card px-2 text-center font-bold outline-none focus-visible:ring-4 focus-visible:ring-brand/25 disabled:opacity-100 ${
                            checked
                              ? correct
                                ? 'border-green-600 text-green-700 dark:text-green-400'
                                : 'border-red-500 text-red-600 dark:text-red-400'
                              : chosen
                                ? 'border-brand text-brand dark:text-indigo-300'
                                : 'border-line'
                          }`}
                        >
                          <option value="">–</option>
                          {right.map((_, j) => (
                            <option key={j} value={letters[j]}>
                              {letters[j]}
                            </option>
                          ))}
                        </select>
                        {checked &&
                          (correct ? (
                            <Check size={20} aria-label="Correct" className="text-green-600" />
                          ) : (
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-red-600 dark:text-red-400">
                              <X size={18} aria-label="Wrong" /> {letterOf(pair.id)}
                            </span>
                          ))}
                      </div>
                    </div>
                  </td>

                  <td className="border-l border-line px-3 py-3 sm:px-6">
                    <div className={`flex items-center gap-2 sm:gap-3 ${taken >= 0 && !checked ? 'opacity-55' : ''}`}>
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/10 text-sm font-bold text-brand dark:text-indigo-300">
                        {letter}
                      </span>
                      <span className="min-w-0 flex-1 font-semibold">{definition.right}</span>
                      {taken >= 0 && (
                        <span className="shrink-0 rounded-full bg-body px-2 py-0.5 text-xs font-bold text-muted" title="Chosen for">
                          {taken + 1}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {checked && (
        <p className="mt-4 text-center text-sm font-semibold text-muted">
          Answers: {pairs.map((p, i) => `${i + 1} → ${letterOf(p.id)}`).join(' · ')}
        </p>
      )}

      <ActivityFooter
        checked={checked}
        canCheck={pairs.every((p) => answers[p.id])}
        score={score}
        total={pairs.length}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setAnswers({})
          setChecked(false)
        }}
      />
    </>
  )
}
