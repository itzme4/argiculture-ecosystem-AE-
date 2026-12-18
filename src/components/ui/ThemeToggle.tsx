'use client'

import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/components/layout/ThemeProvider'
import { cn } from '@/lib/utils'

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'p-2 rounded-full border border-[var(--border-color)] hover:bg-brand-500/10 transition-colors text-[var(--text-primary)]',
        className
      )}
    >
      {theme === 'dark' ? <Sun size={18} className="text-gold-400" /> : <Moon size={18} className="text-brand-700" />}
    </button>
  )
}
