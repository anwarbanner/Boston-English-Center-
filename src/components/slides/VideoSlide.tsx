import { useRef, useState } from 'react'
import { useYouTubePlayer } from '../../hooks/useYouTubePlayer'
import { parseTime } from '../../lib/time'
import type { SlideOf } from '../../types/lesson'
import { Button } from '../ui/Button'
import { SlideHeading } from '../ui/SlideHeading'
import { SyncedTranscript } from '../ui/SyncedTranscript'
import { TranscriptLines } from '../ui/Transcript'

const panelClass = 'max-h-96 lg:absolute lg:inset-0 lg:max-h-none lg:overflow-y-auto'

export function VideoSlide({ slide }: { slide: SlideOf<'video'> }) {
  const [open, setOpen] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const { time, seek } = useYouTubePlayer(iframeRef, slide.youtubeId)

  const starts = slide.dialogue.map((line) => parseTime(line.time))
  const timed = starts.some((start) => start !== null)
  const active = starts.findLastIndex((start) => start !== null && start <= time)

  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <div className={`grid w-full gap-4 ${open ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : ''}`}>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
          {slide.youtubeId ? (
            <iframe
              ref={iframeRef}
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
              title={slide.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <p className="grid size-full place-items-center p-6 text-center text-slate-300">Video coming soon</p>
          )}
        </div>
        {open && (
          <aside aria-label="Transcript" className="relative">
            {timed ? (
              <SyncedTranscript
                lines={slide.dialogue}
                starts={starts}
                active={active}
                onSelect={seek}
                className={panelClass}
              />
            ) : (
              <TranscriptLines lines={slide.dialogue} className={panelClass} />
            )}
          </aside>
        )}
      </div>
      <div className="mt-4">
        <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide transcript' : 'Show transcript'}
        </Button>
      </div>
    </>
  )
}
