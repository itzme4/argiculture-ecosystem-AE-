'use client'
import { create } from 'zustand'
import type { Language } from '@/types'

interface LangState {
  language: Language
  setLanguage: (l: Language) => void
  hydrate: () => void
}

const VALID: Language[] = ['te', 'en', 'hi']

/** One shared language state (v1 created separate state per component, so the switcher did nothing elsewhere). */
export const useLangStore = create<LangState>((set) => ({
  language: 'te',
  setLanguage: (language) => {
    try { localStorage.setItem('ae-language', language) } catch {}
    if (typeof document !== 'undefined') document.documentElement.lang = language
    set({ language })
  },
  hydrate: () => {
    try {
      const stored = localStorage.getItem('ae-language') as Language | null
      if (stored && VALID.includes(stored)) {
        document.documentElement.lang = stored
        set({ language: stored })
      }
    } catch {}
  },
}))
