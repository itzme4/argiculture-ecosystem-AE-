'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (t: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'light', toggleTheme: () => {}, setTheme: () => {} })

/** Inline script (rendered in <head>) so the saved theme is applied before first paint - no flash. */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('ae-theme');if(t!=='dark'&&t!=='light'){t='light'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})();`

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // v1 returned `children` WITHOUT the provider until mounted, which re-mounted the whole tree.
  const [theme, setThemeState] = useState<Theme>('light')

  useEffect(() => {
    setThemeState(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }, [])

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    try { localStorage.setItem('ae-theme', t) } catch {}
    document.documentElement.classList.toggle('dark', t === 'dark')
  }, [])

  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme])

  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
