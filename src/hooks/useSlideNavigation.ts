import { useCallback, useEffect, useState } from 'react'

function readHash(total: number) {
  const match = /^#slide-(\d+)$/.exec(window.location.hash)
  const index = match ? Number(match[1]) - 1 : 0
  return Math.min(Math.max(index, 0), total - 1)
}

function usesArrowKeys(target: EventTarget | null) {
  return target instanceof HTMLElement && target.closest('input, textarea, select, [data-arrow-keys]') !== null
}

export function useSlideNavigation(total: number) {
  const [index, setIndex] = useState(() => readHash(total))

  const goTo = useCallback(
    (next: number) => {
      if (next >= 0 && next < total) window.location.hash = `slide-${next + 1}`
    },
    [total],
  )

  useEffect(() => {
    const onHashChange = () => setIndex(readHash(total))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [total])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || usesArrowKeys(event.target)) return
      if (event.key === 'ArrowRight') goTo(index + 1)
      if (event.key === 'ArrowLeft') goTo(index - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, index])

  return { index, goTo, isFirst: index === 0, isLast: index === total - 1 }
}
