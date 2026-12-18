'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shield, AlertTriangle, Bot } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const PESTS = [
  {
    name: 'Yellow Stem Borer',
    nameTe: 'పసుపు కాండం తొలుచు పురుగు',
    crops: 'Rice / Paddy',
    symptoms: 'Dead hearts in vegetative stage and white ears during panicle stage.',
    organic: 'Install pheromone traps (5/acre), release Trichogramma japonicum, apply neem seed kernel extract.',
    chemical: 'Consult local Agriculture Officer for approved dosage and follow pesticide label instructions.',
  },
  {
    name: 'American Bollworm',
    nameTe: 'అమెరికన్ కాయ తొలుచు పురుగు',
    crops: 'Cotton, Chilli',
    symptoms: 'Circular boreholes in bolls and pods with larvae feeding inside.',
    organic: 'Pheromone traps, bird perches, Neem oil 1500 ppm, and Bt formulations.',
    chemical: 'Use recommended IPM-compatible sprays strictly as per agricultural university label.',
  },
  {
    name: 'Chilli Leaf Curl (Thrips / Mites / Whitefly)',
    nameTe: 'మిరప ముడత తెగులు',
    crops: 'Chilli',
    symptoms: 'Upward or downward curling of leaves, stunted plant growth, and flower drop.',
    organic: 'Yellow/blue sticky traps, neem oil spray, and border crops like maize.',
    chemical: 'Verify recommended miticide/insecticide with your local Horticulture Officer.',
  },
  {
    name: 'Groundnut Leaf Miner',
    nameTe: 'వేరుశెనగ ఆకు ముడత పురుగు',
    crops: 'Groundnut',
    symptoms: 'White blotches and folded leaflets that turn brown and dry up.',
    organic: 'Light traps, intercropping with pearl millet, neem-based biopesticides.',
    chemical: 'Consult nearest KVK for threshold-based spray guidance.',
  },
]

export default function CropProtectionPage() {
  const [symptoms, setSymptoms] = useState('')
  const router = useRouter()

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Crop Disease &amp; Pest Protection
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Integrated Pest Management (IPM) guide for major Andhra Pradesh crops.
          </p>
        </div>

        <div className="p-3.5 rounded-ae-sm border border-red-500/40 bg-red-500/10 flex items-start gap-3 text-xs text-red-700 dark:text-red-300">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>
            Never rely solely on automated or photo-based suggestions as a confirmed diagnosis.
            Always consult a licensed agronomist or local Agriculture Officer before spraying
            chemicals.
          </span>
        </div>

        {/* v1 had a fake "Choose Image" button that only displayed the file name. Text-only is honest. */}
        <form
          className="card-ae space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (!symptoms.trim()) return
            router.push(`/ai-assistant?q=${encodeURIComponent(`Crop problem - possible causes? ${symptoms.trim()}`)}`)
          }}
        >
          <h2 className="font-bold text-[var(--text-primary)]">Describe the problem</h2>
          <p className="text-xs text-[var(--text-muted)]">Crop, stage and what you see (leaf colour, spots, insects). The AI lists possible causes only - it cannot diagnose from text.</p>
          <textarea rows={3} maxLength={600} className="input-ae" placeholder="e.g. Chilli, 45 days, leaves curling upward and plant stunted" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} />
          <button type="submit" disabled={!symptoms.trim()} className="btn-primary text-xs !py-2.5 !px-5"><Bot size={14} />Ask AI Assistant</button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PESTS.map((p) => (
            <div key={p.name} className="card-ae space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <Shield size={16} className="text-brand-500" />
                    {p.name}
                  </h3>
                  <p className="text-xs text-brand-600 dark:text-brand-400">{p.nameTe}</p>
                </div>
                <Badge variant="success">{p.crops}</Badge>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                <strong>Symptoms:</strong> {p.symptoms}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong>Organic / IPM:</strong> {p.organic}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                <strong>Advisory:</strong> {p.chemical}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
