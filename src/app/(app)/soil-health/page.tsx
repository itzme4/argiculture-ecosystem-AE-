'use client'

import { Layers, ExternalLink } from 'lucide-react'

const AP_SOILS = [
  {
    name: 'Red Soils (ఎర్ర నేలలు)',
    crops: 'Groundnut, Millets, Pulses, Chilli, Mango',
    care: 'Low water retention; add farmyard manure, green manure, and drip irrigation.',
  },
  {
    name: 'Black Cotton Soils (నల్ల రేగడి నేలలు)',
    crops: 'Cotton, Chilli, Tobacco, Bengal Gram, Maize',
    care: 'High moisture retention; ensure good drainage during heavy monsoon rains.',
  },
  {
    name: 'Alluvial & Delta Soils (ఒండ్రు మట్టి నేలలు)',
    crops: 'Paddy, Sugarcane, Banana, Coconut',
    care: 'Fertile soils; follow Soil Health Card balanced NPK and zinc recommendations.',
  },
  {
    name: 'Coastal Sandy Soils (తీరప్రాంత ఇసుక నేలలు)',
    crops: 'Cashew, Coconut, Casuarina, Vegetables',
    care: 'Improve organic carbon with compost and mulching to reduce nutrient leaching.',
  },
]

export default function SoilHealthPage() {
  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Soil Health &amp; Nutrition
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Andhra Pradesh soil profiles, organic carbon care, and Soil Health Card resources.
            </p>
          </div>
          <a
            href="https://soilhealth.dac.gov.in"
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-xs py-2.5 px-4 self-start"
          >
            Soil Health Card Portal
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AP_SOILS.map((soil) => (
            <div key={soil.name} className="card-ae space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Layers size={16} className="text-gold-500" />
                  {soil.name}
                </h2>
                
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong>Suitable Crops:</strong> {soil.crops}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                <strong>Management:</strong> {soil.care}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
