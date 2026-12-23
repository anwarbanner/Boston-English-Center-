import { Play, Square } from 'lucide-react'
import { useState } from 'react'
import { useSpeech } from '../../hooks/useSpeech'
import type { Line, Question, SlideOf } from '../../types/lesson'
import { Button } from '../ui/Button'
import { SlideHeading } from '../ui/SlideHeading'
import { Transcript } from '../ui/Transcript'
import { ActivityFooter } from './ActivityFooter'

const normalise = (text: string) => text.trim().toLowerCase()
const isCorrect = (question: Question, value = '') => normalise(value) === normalise(question.answer)

export function QuizActivity({ slide }: { slide: SlideOf<'quiz'> }) {
  const { questions, listening } = slide
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      {listening && <ListeningPlayer lines={listening} />}
      <ol className="grid gap-4 md:grid-cols-2">
        {questions.map((question, i) => (
          <li key={question.id}>
            <QuestionCard
              number={i + 1}
              question={question}
              value={answers[question.id] ?? ''}
              checked={checked}
              onChange={(value) => setAnswers((prev) => ({ ...prev, [question.id]: value }))}
            />
          </li>
        ))}
      </ol>
      <ActivityFooter
        checked={checked}
        canCheck={questions.every((q) => normalise(answers[q.id] ?? '') !== '')}
        score={questions.filter((q) => isCorrect(q, answers[q.id])).length}
        total={questions.length}
        onCheck={() => setChecked(true)}
        onReset={() => {
          setAnswers({})
          setChecked(false)
        }}
      />
    </>
  )
}

function ListeningPlayer({ lines }: { lines: Line[] }) {
  const { speak, stop, speaking, supported } = useSpeech()

  return (
    <div className="mb-6 text-center">
      {supported && (
        <Button onClick={() => (speaking ? stop() : speak(...lines.map((line) => line.text)))}>
          {speaking ? <Square size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          {speaking ? 'Stop' : 'Play the conversation'}
        </Button>
      )}
      <div className="text-left">
        <Transcript lines={lines} />
      </div>
    </div>
  )
}

interface CardProps {
  number: number
  question: Question
  value: string
  checked: boolean
  onChange: (value: string) => void
}

function QuestionCard({ number, question, value, checked, onChange }: CardProps) {
  const correct = isCorrect(question, value)

  return (
    <fieldset disabled={checked} className="h-full rounded-2xl border border-line bg-card p-4 sm:p-5">
      <legend className="sr-only">Question {number}</legend>
      {question.kind === 'gap' ? (
        <label className="font-bold">
          {number}. {question.before}{' '}
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`Missing word: ${question.before}`}
            autoComplete="off"
            className="w-28 border-b-2 border-brand bg-transparent text-center"
          />
          {question.after}
        </label>
      ) : (
        <>
          <p className="font-bold">
            {number}. {question.prompt}
          </p>
          <div className="mt-3 space-y-2">
            {question.options.map((option) => (
              <label
                key={option}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition ${
                  value === option ? 'border-indigo-500 bg-brand/10' : 'border-line hover:bg-body'
                }`}
              >
                <input
                  type="radio"
                  name={question.id}
                  checked={value === option}
                  onChange={() => onChange(option)}
                  className="accent-brand"
                />
                {option}
              </label>
            ))}
          </div>
        </>
      )}
      {checked && (
        <p className={`mt-3 text-sm font-bold ${correct ? 'text-emerald-600' : 'text-rose-500'}`}>
          {correct ? '✓ Correct' : `✗ Correct answer: ${question.answer}`}
        </p>
      )}
    </fieldset>
  )
}
