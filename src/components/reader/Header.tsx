import { BookOpen, ChevronLeft, ChevronRight, Lightbulb, Maximize, Menu, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import type { useSlideNavigation } from '../../hooks/useSlideNavigation'
import { useTheme } from '../../hooks/useTheme'
import { pad } from '../../lib/text'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'

interface Props {
  nav: ReturnType<typeof useSlideNavigation>
  total: number
  cue?: string
  onOpenMenu: () => void
}

function toggleFullscreen() {
  const change = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.()
  change?.catch(() => undefined)
}

export function Header({ nav, total, cue, onOpenMenu }: Props) {
  const { theme, toggleTheme } = useTheme()
  const [cueOpen, setCueOpen] = useState(false)

  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line bg-body px-4 py-3 lg:px-8">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand text-white">
          <BookOpen size={22} aria-hidden />
        </span>
        <span className="font-extrabold tracking-tight">Boston English Center</span>
      </div>

      <nav
        aria-label="Slides"
        className="order-last flex w-full items-center justify-between gap-3 lg:order-none lg:w-auto"
      >
        <Button variant="secondary" disabled={nav.isFirst} onClick={() => nav.goTo(nav.index - 1)}>
          <ChevronLeft size={16} aria-hidden /> Previous
        </Button>
        <span aria-live="polite" className="rounded-xl border border-line px-4 py-2 text-xs font-bold text-muted">
          {pad(nav.index + 1)} / {pad(total)}
        </span>
        <Button disabled={nav.isLast} onClick={() => nav.goTo(nav.index + 1)}>
          Next <ChevronRight size={16} aria-hidden />
        </Button>
      </nav>

      <div className="flex gap-2">
        {cue && (
          <IconButton label="Teacher cue" aria-expanded={cueOpen} onClick={() => setCueOpen(!cueOpen)}>
            <Lightbulb size={18} />
          </IconButton>
        )}
        <IconButton label={theme === 'dark' ? 'Use light mode' : 'Use dark mode'} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </IconButton>
        <IconButton label="Toggle fullscreen" className="hidden lg:grid" onClick={toggleFullscreen}>
          <Maximize size={18} />
        </IconButton>
        <IconButton label="Open slide list" className="lg:hidden" onClick={onOpenMenu}>
          <Menu size={20} />
        </IconButton>
      </div>

      {cue && cueOpen && (
        <aside className="absolute top-full right-4 mt-2 max-w-xs rounded-2xl border border-line bg-card p-4 text-sm shadow-xl">
          <p className="font-bold">Teacher cue</p>
          <p className="mt-1 text-muted">{cue}</p>
        </aside>
      )}
    </header>
  )
}
