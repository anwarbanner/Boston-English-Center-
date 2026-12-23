import { useState } from 'react'
import { useSlideNavigation } from '../../hooks/useSlideNavigation'
import type { Lesson } from '../../types/lesson'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { SlideStage } from './SlideStage'

export function Reader({ lesson }: { lesson: Lesson }) {
  const { slides } = lesson
  const nav = useSlideNavigation(slides.length)
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const slide = slides[nav.index]

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Header nav={nav} total={slides.length} cue={slide.cue} onOpenMenu={() => setMenuOpen(true)} />

      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-line bg-card px-4 py-3 sm:px-8">
            <p className="text-xs font-semibold text-muted sm:text-sm">
              {lesson.level} › {lesson.unit}
            </p>
            <h1 className="mt-1 text-xl font-extrabold tracking-tight sm:text-3xl">{lesson.title}</h1>
          </div>
          <div
            role="progressbar"
            aria-label="Lesson progress"
            aria-valuemin={1}
            aria-valuemax={slides.length}
            aria-valuenow={nav.index + 1}
            className="h-1 bg-line"
          >
            <div
              className="h-full bg-linear-to-r from-blue-500 to-violet-500 transition-[width]"
              style={{ width: `${((nav.index + 1) / slides.length) * 100}%` }}
            />
          </div>
          <SlideStage key={slide.id} slide={slide} onNext={() => nav.goTo(nav.index + 1)} />
        </main>

        <Sidebar
          level={lesson.level}
          slides={slides}
          current={nav.index}
          open={menuOpen}
          collapsed={collapsed}
          onClose={() => setMenuOpen(false)}
          onToggleCollapsed={() => setCollapsed(!collapsed)}
          onSelect={(i) => {
            nav.goTo(i)
            setMenuOpen(false)
          }}
        />
      </div>
    </div>
  )
}
