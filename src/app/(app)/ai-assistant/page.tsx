'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslation } from '@/hooks/useTranslation'
import { AlertTriangle } from 'lucide-react'
import ChatInterface from '@/components/ai/ChatInterface'

function AIAssistantInner() {
  const { language, setLanguage } = useTranslation()
  const initialQuestion = useSearchParams().get('q')?.slice(0, 600) ?? ''

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              AI Farming Assistant
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              Demo assistant with sample answers (no AI connected). Verify advice with your Agriculture Officer.
            </p>
          </div>
          <div className="flex gap-2">
            {[
              { code: 'te' as const, label: 'తెలుగు' },
              { code: 'en' as const, label: 'English' },
              { code: 'hi' as const, label: 'हिन्दी' },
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

        <div className="p-3 rounded-ae-sm border border-gold-500/40 bg-gold-500/10 flex items-center gap-2.5 text-xs text-gold-700 dark:text-gold-300">
          <AlertTriangle size={15} className="shrink-0" />
          <span>
            AI guidance is informational only. Verify government scheme eligibility on official
            portals and consult local Agriculture Officers / KVKs for critical crop decisions.
          </span>
        </div>

        <ChatInterface language={language} initialQuestion={initialQuestion} />
      </div>
    </>
  )
}

export default function AIAssistantPage() {
  return (
    <Suspense fallback={null}>
      <AIAssistantInner />
    </Suspense>
  )
}
