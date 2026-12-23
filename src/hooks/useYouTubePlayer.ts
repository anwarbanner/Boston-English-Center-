import { useEffect, useRef, useState, type RefObject } from 'react'

interface YTPlayer {
  getCurrentTime(): number
  seekTo(seconds: number, allowSeekAhead: boolean): void
  playVideo(): void
  destroy(): void
}

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLIFrameElement, opts: object) => YTPlayer }
    onYouTubeIframeAPIReady?: () => void
  }
}

let apiPromise: Promise<void> | null = null

function loadApi() {
  if (window.YT?.Player) return Promise.resolve()
  apiPromise ??= new Promise<void>((resolve) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve()
    }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(script)
  })
  return apiPromise
}

export function useYouTubePlayer(iframeRef: RefObject<HTMLIFrameElement | null>, videoId: string | null) {
  const playerRef = useRef<YTPlayer | null>(null)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe || !videoId) return
    let cancelled = false
    let timer: number | undefined

    loadApi().then(() => {
      if (cancelled || !window.YT) return
      const player = new window.YT.Player(iframe, {
        events: {
          onReady: () => {
            if (cancelled) return
            playerRef.current = player
            timer = window.setInterval(() => setTime(player.getCurrentTime() ?? 0), 250)
          },
        },
      })
    })

    return () => {
      cancelled = true
      window.clearInterval(timer)
      playerRef.current = null
    }
  }, [iframeRef, videoId])

  const seek = (seconds: number) => {
    const player = playerRef.current
    if (!player) return
    player.seekTo(seconds, true)
    player.playVideo()
    setTime(seconds)
  }

  return { time, seek }
}
