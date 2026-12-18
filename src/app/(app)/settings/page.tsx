'use client'

import ThemeToggle from '@/components/ui/ThemeToggle'
import { useTranslation } from '@/hooks/useTranslation'
import type { Language } from '@/types'

export default function SettingsPage() {
  const { language, setLanguage } = useTranslation()

  return (
    <>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Settings</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Customize language, appearance, and accessibility preferences.
          </p>
        </div>

        <div className="card-ae space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-[var(--text-primary)]">Theme Mode</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Switch between Light Mode and Deep Forest Night Mode.
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className="pt-4 border-t border-[var(--border-color)]">
            <h2 className="font-bold text-sm text-[var(--text-primary)] mb-2">
              Preferred Interface Language
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { code: 'te' as Language, label: 'తెలుగు (Telugu)' },
                { code: 'en' as Language, label: 'English' },
                { code: 'hi' as Language, label: 'हिन्दी (Hindi)' },
              ].map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`chip ${language === l.code ? 'chip-selected' : ''}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
