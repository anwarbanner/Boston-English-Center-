import { useEffect, useRef } from 'react'
import type { Line } from '../../types/lesson'

interface Props {
  lines: Line[]
  starts: (number | null)[]
  active: number
  onSelect: (seconds: number) => void
  className?: string
}

export function SyncedTranscript({ lines, starts, active, onSelect, className = '' }: Props) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    const item = list?.children[active] as HTMLElement | undefined
    if (!list || !item || list.scrollHeight <= list.clientHeight) return
    const top = item.offsetTop - list.offsetTop
    if (top < list.scrollTop || top + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: top - list.clientHeight / 3, behavior: 'smooth' })
    }
  }, [active])

  return (
    <ol ref={listRef} className={`space-y-1 overflow-y-auto rounded-2xl border border-line bg-card p-2 sm:p-3 ${className}`}>
      {lines.map((line, i) => {
        const start = starts[i]
        const isActive = i === active
        const subtle = isActive ? 'text-white/80' : 'text-muted'
        return (
          <li key={i}>
            <button
              type="button"
              disabled={start === null}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => start !== null && onSelect(start)}
              className={`flex w-full gap-3 rounded-xl px-3 py-2 text-left transition ${
                isActive ? 'bg-brand text-white shadow-md shadow-brand/20' : 'hover:bg-body'
              }`}
            >
              <span className={`w-10 shrink-0 pt-0.5 text-xs font-bold tabular-nums ${subtle}`}>{line.time}</span>
              <span>
                <span className={`block text-xs font-bold tracking-wide uppercase ${subtle}`}>{line.speaker}</span>
                {line.text}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
