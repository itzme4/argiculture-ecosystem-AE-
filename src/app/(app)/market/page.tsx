'use client'

import { useMemo, useState } from 'react'
import { AlertTriangle, ExternalLink, KeyRound } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { formatCurrency } from '@/lib/utils'
import { MANDI_PRICES } from '@/lib/static-data'

// Names as published in the Agmarknet dataset.
const COMMODITIES = ['all', 'Paddy(Dhan)(Common)', 'Cotton', 'Dry Chillies', 'Groundnut', 'Maize', 'Tomato', 'Onion', 'Turmeric']

export default function MarketPage() {
  const [commodity, setCommodity] = useState('all')
  const prices = useMemo(() => (commodity === 'all' ? MANDI_PRICES : MANDI_PRICES.filter((p) => p.commodity === commodity)), [commodity])
  const source = 'Sample mandi rates (static demo data)'
  const isDemo = true
  const configured = true
  const loading = false
  const error: string | null = null

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Market Intelligence</h1>
          {isDemo && <Badge variant="demo">SAMPLE DATA</Badge>}
        </div>
        <p className="text-sm text-[var(--text-muted)] mt-1">Latest mandi prices reported in Andhra Pradesh (₹ per quintal).</p>
      </div>

      <div className="p-3.5 rounded-xl border border-gold-500/40 bg-gold-500/10 flex items-start gap-3 text-xs text-gold-800 dark:text-gold-200">
        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
        <span>Prices are reported by mandis and may lag by a day. They are not a guarantee of the rate you will get. Confirm at your local mandi or on{' '}
          <a href="https://agmarknet.gov.in" target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-1">Agmarknet<ExternalLink size={10} /></a> /{' '}
          <a href="https://enam.gov.in" target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-1">eNAM<ExternalLink size={10} /></a>.</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {COMMODITIES.map((c) => (
          <button key={c} onClick={() => setCommodity(c)} className={`chip ${commodity === c ? 'chip-selected' : ''}`}>{c === 'all' ? 'All crops' : c}</button>
        ))}
      </div>

      {!configured ? (
        <div className="card-ae flex items-start gap-3 text-sm">
          <KeyRound className="text-gold-600 shrink-0" size={20} />
          <div>
            <div className="font-bold">Live mandi prices are not connected yet</div>
            <p className="text-[var(--text-muted)] mt-1">Add a free <code>DATA_GOV_IN_API_KEY</code> (from data.gov.in) to the server environment. Until then, no prices are shown rather than showing made-up ones.</p>
          </div>
        </div>
      ) : error ? (
        <div className="alert-red p-4 rounded-xl text-sm">{error}</div>
      ) : (
        <div className="card-ae !p-0 overflow-x-auto">
          {loading ? (
            <div className="p-6"><div className="skeleton h-32" /></div>
          ) : prices.length === 0 ? (
            <div className="p-8 text-center text-sm text-[var(--text-muted)]">No arrivals reported for this selection today. Try another crop.</div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="border-b border-[var(--border-color)] text-xs uppercase text-[var(--text-muted)]">
                <tr><th className="px-4 py-3">Commodity</th><th className="px-4 py-3">Market</th><th className="px-4 py-3">District</th><th className="px-4 py-3">Min</th><th className="px-4 py-3">Modal</th><th className="px-4 py-3">Max</th><th className="px-4 py-3">Date</th></tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {prices.map((row, i) => (
                  <tr key={`${row.market}-${row.commodity}-${row.variety}-${i}`} className="hover:bg-gold-400/5 transition-colors">
                    <td className="px-4 py-3 font-medium">{row.commodity}{row.variety && row.variety !== 'Other' ? <span className="text-[var(--text-muted)] text-xs"> &middot; {row.variety}</span> : null}</td>
                    <td className="px-4 py-3">{row.market}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)]">{row.district}</td>
                    <td className="px-4 py-3 text-brand-700 dark:text-brand-300">{formatCurrency(row.minPrice)}</td>
                    <td className="px-4 py-3 font-bold text-gold-700 dark:text-gold-300">{formatCurrency(row.modalPrice)}</td>
                    <td className="px-4 py-3 text-red-700 dark:text-red-300">{formatCurrency(row.maxPrice)}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)] whitespace-nowrap">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      {source && <p className="text-xs text-[var(--text-muted)]">Source: {source}</p>}
    </div>
  )
}
