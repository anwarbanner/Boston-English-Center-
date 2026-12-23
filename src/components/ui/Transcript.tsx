import { useState } from 'react'
import type { Line } from '../../types/lesson'
import { Button } from './Button'

export function TranscriptLines({ lines, className = '' }: { lines: Line[]; className?: string }) {
  return (
    <dl className={`space-y-3 rounded-2xl border border-line bg-card p-4 sm:p-6 ${className}`}>
      {lines.map((line, i) => (
        <div key={i} className="sm:flex sm:gap-3">
          <dt className="w-24 shrink-0 font-bold text-muted">{line.speaker}</dt>
          <dd>{line.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Transcript({ lines }: { lines: Line[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="mt-4">
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide transcript' : 'Show transcript'}
      </Button>
      {open && <TranscriptLines lines={lines} className="mt-4" />}
    </div>
  )
}
