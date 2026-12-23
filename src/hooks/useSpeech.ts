import { useCallback, useEffect, useState } from 'react'

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false)

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  const speak = useCallback((...texts: string[]) => {
    if (!supported || texts.length === 0) return
    window.speechSynthesis.cancel()
    texts.forEach((text, i) => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.9
      if (texts.length > 1) utterance.pitch = i % 2 === 0 ? 1.15 : 0.85
      if (i === texts.length - 1) utterance.onend = () => setSpeaking(false)
      window.speechSynthesis.speak(utterance)
    })
    setSpeaking(true)
  }, [])

  useEffect(() => stop, [stop])

  return { speak, stop, speaking, supported }
}
