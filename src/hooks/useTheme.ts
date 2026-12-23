import { useEffect } from 'react'
import { useStoredState } from './useStoredState'

type Theme = 'dark' | 'light'

export function useTheme() {
  const [theme, setTheme] = useStoredState<Theme>('reader-theme', 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return { theme, toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}
