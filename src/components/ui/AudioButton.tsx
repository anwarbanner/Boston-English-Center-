import { Volume2 } from 'lucide-react'
import { useSpeech } from '../../hooks/useSpeech'

export function AudioButton({ text }: { text: string }) {
  const { speak, supported } = useSpeech()
  if (!supported) return null

  return (
    <button
      type="button"
      aria-label={`Listen to: ${text}`}
      onClick={() => speak(text)}
      className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-blue-600 to-brand text-white transition hover:brightness-110"
    >
      <Volume2 size={18} aria-hidden />
    </button>
  )
}
