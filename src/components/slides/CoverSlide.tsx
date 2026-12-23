import { ArrowRight } from 'lucide-react'
import { riseDelay as delay } from '../../lib/motion'
import type { SlideOf } from '../../types/lesson'

export function CoverSlide({ slide, onStart }: { slide: SlideOf<'cover'>; onStart: () => void }) {
  return (
    <div className="grid place-items-center gap-3 text-center sm:gap-4">
      {slide.unitNumber && (
        <div
          className="rise-in inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-card/70 px-4 py-2 text-[0.72rem] font-black tracking-[0.22em] uppercase shadow-sm shadow-indigo-500/10 backdrop-blur"
          style={delay(0)}
        >
          <span className="text-muted">Unit</span>
          <span className="grid size-6 place-items-center rounded-full bg-linear-to-br from-purple-600 via-indigo-600 to-blue-600 text-[0.7rem] tracking-normal text-white">
            {slide.unitNumber}
          </span>
        </div>
      )}

      {slide.unitTitle && (
        <p className="rise-in text-lg font-black tracking-tight sm:text-xl lg:text-2xl" style={delay(80)}>
          {slide.unitTitle}
        </p>
      )}

      <h2 className="rise-in flex flex-wrap items-center justify-center gap-2 pt-1 sm:gap-3" style={delay(160)}>
        <span className="inline-flex items-center rounded-full border border-white/20 bg-linear-to-br from-purple-600 via-indigo-600 to-blue-600 px-4 py-1.5 text-[0.8rem] font-black tracking-[0.14em] text-white uppercase shadow-sm shadow-indigo-500/20 sm:px-5 sm:py-2 sm:text-[0.95rem]">
          {slide.badge}
        </span>
        <span className="title-gradient pb-1 text-4xl leading-[1.05] font-black tracking-tight sm:text-5xl xl:text-6xl">
          {slide.title}
        </span>
      </h2>

      <p className="rise-in text-sm font-bold text-muted" style={delay(220)}>
        {slide.level}
      </p>

      {slide.photo && (
        <figure className="rise-in mt-2 w-full max-w-[380px] sm:max-w-[600px] lg:max-w-[720px]" style={delay(280)}>
          <img
            src={slide.photo.src}
            alt={slide.photo.alt ?? ''}
            draggable={false}
            className="block max-h-[44dvh] w-full rounded-[1.75rem] border border-line object-cover shadow-2xl shadow-slate-900/15 select-none dark:shadow-none"
          />
        </figure>
      )}

      <button
        type="button"
        onClick={onStart}
        className="rise-in mt-2 inline-flex h-16 w-64 max-w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-linear-to-br from-purple-600 via-indigo-600 to-blue-600 px-6 text-base font-black text-white shadow-xl shadow-indigo-600/20 transition-transform duration-200 hover:scale-[1.04] focus-visible:ring-4 focus-visible:ring-indigo-500/30 focus-visible:outline-none active:scale-95"
        style={delay(360)}
      >
        Start lesson
        <span aria-hidden className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/20">
          <ArrowRight size={18} />
        </span>
      </button>
    </div>
  )
}
