import { Button } from '../ui/Button'

interface Props {
  checked: boolean
  canCheck: boolean
  score: number
  total: number
  onCheck: () => void
  onReset: () => void
}

export function ActivityFooter({ checked, canCheck, score, total, onCheck, onReset }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
      <p role="status" className="font-bold">
        {checked && `Score: ${score} / ${total}`}
      </p>
      {checked ? (
        <Button variant="secondary" onClick={onReset}>
          Try again
        </Button>
      ) : (
        <Button disabled={!canCheck} onClick={onCheck}>
          Check answers
        </Button>
      )}
    </div>
  )
}
