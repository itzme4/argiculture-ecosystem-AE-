'use client'

import { useState, useMemo } from 'react'
import { Search, AlertTriangle } from 'lucide-react'
import { GOVERNMENT_SCHEMES, SCHEMES_DISCLAIMER } from '@/lib/schemes-data'
import SchemeCard from '@/components/schemes/SchemeCard'
import SchemeDetail from '@/components/schemes/SchemeDetail'
import type { GovernmentScheme } from '@/types'

const CATEGORIES = ['All', ...Array.from(new Set(GOVERNMENT_SCHEMES.map((s) => s.category)))]

export default function SchemesPage() {
  const [level, setLevel] = useState<'all' | 'central' | 'state'>('all')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null)

  const filtered = useMemo(() => {
    return GOVERNMENT_SCHEMES.filter((s) => {
      if (level !== 'all' && s.level !== level) return false
      if (category !== 'All' && s.category !== category) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return (
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.benefits.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [level, category, search])

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Government Schemes Portal
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Central and Andhra Pradesh farmer welfare schemes with official portal links.
          </p>
        </div>

        <div className="p-3.5 rounded-ae-sm border border-gold-500/40 bg-gold-500/10 flex items-start gap-3 text-xs text-gold-700 dark:text-gold-300">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>{SCHEMES_DISCLAIMER}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            {[
              { id: 'all' as const, label: 'All Schemes' },
              { id: 'central' as const, label: 'Central Govt' },
              { id: 'state' as const, label: 'Andhra Pradesh' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setLevel(tab.id)}
                className={`chip ${level === tab.id ? 'chip-selected' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3.5 top-3.5 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search schemes (e.g. PM-KISAN, drip, insurance)..."
              className="input-ae pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`chip ${category === cat ? 'chip-selected' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onViewDetails={(s) => setSelectedScheme(s)}
            />
          ))}
        </div>

        <SchemeDetail scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />
      </div>
    </>
  )
}
