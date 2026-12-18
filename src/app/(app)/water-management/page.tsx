'use client'

import { Droplets, ExternalLink } from 'lucide-react'

const METHODS = [
  { name: 'Drip Irrigation', efficiency: 90, note: 'Ideal for Chilli, Cotton, Horticulture, and Sugarcane.' },
  { name: 'Sprinkler Irrigation', efficiency: 75, note: 'Great for Groundnut, Pulses, and Millets.' },
  { name: 'Controlled Furrow / AWD', efficiency: 65, note: 'Reduces water usage in Paddy fields.' },
  { name: 'Traditional Flood Irrigation', efficiency: 50, note: 'Higher evaporation and runoff losses.' },
]

export default function WaterManagementPage() {
  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Irrigation &amp; Water Management
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Improve water-use efficiency across Krishna, Godavari, Penna, and borewell systems.
            </p>
          </div>
          <a
            href="https://pmksy.gov.in"
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-xs py-2.5 px-4 self-start"
          >
            PMKSY Micro-Irrigation Portal
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="card-ae space-y-5">
          <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Droplets size={18} className="text-brand-600" />
            Irrigation Efficiency Comparison
          </h2>
          <div className="space-y-4">
            {METHODS.map((m) => (
              <div key={m.name}>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-[var(--text-primary)]">{m.name}</span>
                  <span className="text-brand-600 dark:text-brand-400">~{m.efficiency}%</span>
                </div>
                <div className="w-full h-2.5 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full"
                    style={{ width: `${m.efficiency}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
