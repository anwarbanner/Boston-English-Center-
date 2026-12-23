import type { SlideOf } from '../../types/lesson'
import { AudioButton } from '../ui/AudioButton'
import { SlideHeading } from '../ui/SlideHeading'

const headerColours = ['bg-red-700', 'bg-green-700', 'bg-violet-700']

export function ExpressionsSlide({ slide }: { slide: SlideOf<'expressions'> }) {
  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle} />
      <div className="grid gap-4 md:grid-cols-3">
        {slide.groups.map((group, i) => (
          <section key={group.id} className="rounded-3xl border border-line bg-card p-3">
            <h3 className={`rounded-xl px-4 py-3 font-bold text-white ${headerColours[i % headerColours.length]}`}>
              {group.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-body p-3 text-sm font-semibold">
                  {item}
                  <AudioButton text={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
