import type { SlideOf } from '../../types/lesson'
import { SlideHeading } from '../ui/SlideHeading'

export function WordwallSlide({ slide }: { slide: SlideOf<'wordwall'> }) {
  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <div className="mx-auto w-full max-w-3xl">
        <div className="aspect-[500/380] overflow-hidden rounded-2xl border border-line bg-white">
          <iframe className="size-full" src={slide.src} title={slide.title} allowFullScreen />
        </div>
      </div>
    </>
  )
}
