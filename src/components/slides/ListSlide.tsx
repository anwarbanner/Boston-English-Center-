import { riseDelay } from '../../lib/motion'
import { capitalize, pad } from '../../lib/text'
import type { SlideOf } from '../../types/lesson'
import { SlideHeading } from '../ui/SlideHeading'

const badges = [
  'text-indigo-600 border-indigo-100 bg-indigo-50/80 dark:text-indigo-300',
  'text-emerald-600 border-emerald-100 bg-emerald-50/80 dark:text-emerald-300',
  'text-amber-600 border-amber-100 bg-amber-50/80 dark:text-amber-300',
  'text-rose-600 border-rose-100 bg-rose-50/80 dark:text-rose-300',
  'text-sky-600 border-sky-100 bg-sky-50/80 dark:text-sky-300',
]

export function ListSlide({ slide }: { slide: SlideOf<'list'> }) {
  return (
    <>
      <SlideHeading title={slide.title} subtitle={slide.subtitle ?? slide.intro} />
      <ol className="mx-auto flex w-full max-w-3xl flex-col gap-3 sm:gap-4">
        {slide.items.map((item, i) => (
          <li
            key={item}
            className="rise-in flex items-start gap-4 rounded-3xl border border-line bg-card px-5 py-4 shadow-sm sm:gap-6 sm:py-5"
            style={riseDelay(i * 70)}
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-2xl border-2 text-[0.95rem] font-extrabold sm:size-12 dark:border-white/10 dark:bg-white/5 ${badges[i % badges.length]}`}
            >
              {pad(i + 1)}
            </span>
            <div className={`min-w-0 flex-1 ${slide.labels?.[i] ? '' : 'self-center'}`}>
              {slide.labels?.[i] && (
                <span className="mb-1 block text-[0.65rem] font-black tracking-[0.22em] text-muted/70 uppercase">
                  {slide.labels[i]}
                </span>
              )}
              <p className="leading-normal font-bold sm:text-lg">{capitalize(item)}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
