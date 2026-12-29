import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          const next: Theme = event.matches ? 'dark' : 'light'
          document.documentElement.classList.toggle('dark', next === 'dark')
          setTheme(next)
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    media.addEventListener('change', handleSystemChange)
    return () => media.removeEventListener('change', handleSystemChange)
  }, [])

  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    root.classList.add('theme-transition')
    root.classList.toggle('dark', next === 'dark')
    setTheme(next)

    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore storage restrictions
    }

    window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, 320)
  }, [theme])

  return { theme, toggleTheme }
}

