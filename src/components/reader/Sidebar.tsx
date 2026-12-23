import { PanelRightClose, PanelRightOpen, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { pad } from '../../lib/text'
import type { Slide } from '../../types/lesson'
import { IconButton } from '../ui/IconButton'

interface Props {
  level: string
  slides: Slide[]
  current: number
  open: boolean
  collapsed: boolean
  onClose: () => void
  onToggleCollapsed: () => void
  onSelect: (index: number) => void
}

export function Sidebar({ level, slides, current, open, collapsed, onClose, onToggleCollapsed, onSelect }: Props) {
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' })
  }, [current, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <>
      {open && <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={onClose} />}
      <aside
        aria-label="Slide navigation"
        className={`fixed inset-y-0 right-0 z-30 w-80 max-w-[85vw] flex-col border-l border-line bg-card lg:static lg:z-auto lg:flex ${
          open ? 'flex' : 'hidden'
        } ${collapsed ? 'lg:w-20' : 'lg:w-80'}`}
      >
        <div className="flex items-center gap-4 border-b border-line p-4">
          <IconButton
            label={collapsed ? 'Expand slide list' : 'Collapse slide list'}
            className="hidden lg:grid"
            onClick={onToggleCollapsed}
          >
            {collapsed ? <PanelRightOpen size={18} /> : <PanelRightClose size={18} />}
          </IconButton>
          <div className={`flex-1 ${collapsed ? 'lg:hidden' : ''}`}>
            <p className="text-xs font-bold tracking-widest text-muted uppercase">{level}</p>
            <p className="text-sm font-bold">Slide Navigation</p>
          </div>
          <IconButton label="Close slide list" className="lg:hidden" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </div>

        <ol className="flex-1 space-y-1 overflow-y-auto p-4">
          {slides.map((slide, i) => {
            const active = i === current
            return (
              <li key={slide.id}>
                <button
                  ref={active ? activeRef : undefined}
                  type="button"
                  aria-current={active ? 'step' : undefined}
                  aria-label={`Slide ${i + 1}: ${slide.title}`}
                  onClick={() => onSelect(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-2.5 text-left transition ${
                    active ? 'border-indigo-500 bg-body' : 'border-transparent hover:bg-body'
                  } ${collapsed ? 'lg:justify-center lg:p-1' : ''}`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${
                      active ? 'bg-brand text-white' : 'border border-line'
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className={collapsed ? 'lg:hidden' : ''}>
                    <span className="block text-[11px] font-bold text-muted uppercase">Slide {i + 1}</span>
                    <span className="block text-sm font-bold">{slide.title}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </aside>
    </>
  )
}
