'use client'

import { useCallback, useEffect } from 'react'
import en from '@/locales/en/common.json'
import te from '@/locales/te/common.json'
import hi from '@/locales/hi/common.json'
import { useLangStore } from '@/stores/langStore'
import type { Language } from '@/types'

const translations: Record<Language, unknown> = { en, te, hi }

function get(obj: unknown, path: string): string | undefined {
  const r = path.split('.').reduce<unknown>((acc, k) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[k] : undefined), obj)
  return typeof r === 'string' ? r : undefined
}

let hydrated = false

export function useTranslation() {
  const language = useLangStore((s) => s.language)
  const setLanguage = useLangStore((s) => s.setLanguage)
  const hydrate = useLangStore((s) => s.hydrate)

  useEffect(() => {
    if (!hydrated) {
      hydrated = true
      hydrate()
    }
  }, [hydrate])

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      let value = get(translations[language], key) ?? get(translations.en, key) ?? key
      if (vars) for (const [k, v] of Object.entries(vars)) value = value.split(`{{${k}}}`).join(String(v))
      return value
    },
    [language]
  )

  return { t, language, setLanguage }
}
