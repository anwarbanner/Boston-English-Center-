type Status = 'empty' | 'short' | 'long' | 'ok'

const plural = (n: number) => `${n} word${n === 1 ? '' : 's'}`

const styles: Record<Status, { text: string; bar: string }> = {
  empty: { text: 'text-muted', bar: 'bg-line' },
  short: { text: 'text-amber-600 dark:text-amber-400', bar: 'bg-amber-500' },
  long: { text: 'text-red-600 dark:text-red-400', bar: 'bg-red-500' },
  ok: { text: 'text-green-700 dark:text-green-400', bar: 'bg-green-600' },
}

function statusOf(words: number, min: number, max: number): Status {
  if (words === 0) return 'empty'
  if (words < min) return 'short'
  if (words > max) return 'long'
  return 'ok'
}

interface Props {
  words: number
  min: number
  max: number
}

export function WordCounter({ words, min, max }: Props) {
  const status = statusOf(words, min, max)
  const message = {
    empty: `Write ${min}–${max} words.`,
    short: `${plural(min - words)} to go.`,
    long: `${plural(words - max)} too many.`,
    ok: 'Great length!',
  }[status]

  return (
    <>
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span className={styles[status].text} aria-live="polite">
          {message}
        </span>
        <span className="text-muted tabular-nums">
          {words} / {min}–{max} words
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-body">
        <div
          className={`h-full rounded-full transition-all ${styles[status].bar}`}
          style={{ width: `${Math.min((words / max) * 100, 100)}%` }}
        />
      </div>
    </>
  )
}
