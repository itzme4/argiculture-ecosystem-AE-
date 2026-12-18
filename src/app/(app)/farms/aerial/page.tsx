'use client'

import { Suspense, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { MapPin, Sprout, Ruler, Droplets } from 'lucide-react'
import { useFarms } from '@/hooks/useFarms'
import FarmEmptyState from '@/components/farms/FarmEmptyState'
import FarmAerial, { CROP_INFO } from '@/components/farms/FarmAerial'

function AerialInner() {
  const { farms, loading } = useFarms()
  const queryId = useSearchParams().get('farmId')
  const [farmId, setFarmId] = useState(queryId ?? '')
  const farm = useMemo(() => farms.find((f) => f.id === farmId) || farms[0], [farms, farmId])
  const zones = farm?.farmConfig3d?.cropZones ?? []
  const crops = Array.from(new Set(zones.map((z) => (z.cropType in CROP_INFO ? z.cropType : 'Other'))))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">2D Aerial Farm View</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Top-down view of your mixed crops, water points and buildings. A planning picture, not a survey.
          </p>
        </div>
        {farms.length > 1 && (
          <select className="input-ae !w-auto" value={farm?.id} onChange={(e) => setFarmId(e.target.value)} aria-label="Select farm">
            {farms.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        )}
      </div>

      {!loading && !farm ? (
        <FarmEmptyState />
      ) : farm ? (
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="card-ae !p-3">
            <div className="overflow-hidden rounded-ae-sm border border-[var(--border-color)] aspect-[4/3]">
              <FarmAerial farm={farm} labels className="h-full w-full" />
            </div>
            {zones.length === 0 && (
              <p className="text-xs text-center mt-3 text-[var(--text-muted)]">No crop zones saved for this farm yet.</p>
            )}
          </div>

          <div className="space-y-4">
            <div className="card-ae space-y-3">
              <h2 className="font-bold text-[var(--text-primary)]">{farm.name}</h2>
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                <MapPin size={13} className="text-brand-500 shrink-0" />
                {[farm.village, farm.mandal, farm.district].filter(Boolean).join(', ') || 'Andhra Pradesh'}
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl glass"><Ruler size={14} className="mx-auto mb-1 text-brand-500" />{farm.landSize ?? '-'} {farm.landUnit ?? ''}</div>
                <div className="p-2 rounded-xl glass"><Sprout size={14} className="mx-auto mb-1 text-brand-500" />{zones.length} plots</div>
                <div className="p-2 rounded-xl glass"><Droplets size={14} className="mx-auto mb-1 text-brand-500" />{farm.waterSource ?? '-'}</div>
              </div>
            </div>

            <div className="card-ae">
              <h2 className="font-bold text-[var(--text-primary)] mb-3">Crops in this farm</h2>
              <ul className="space-y-2">
                {crops.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-sm">
                    <span className="w-5 h-5 rounded-md border border-white/30 shrink-0" style={{ background: CROP_INFO[c].swatch }} />
                    <span className="text-[var(--text-primary)]">{c}</span>
                    <span className="text-[var(--text-muted)]">{CROP_INFO[c].te}</span>
                  </li>
                ))}
                {crops.length === 0 && <li className="text-xs text-[var(--text-muted)]">No crops yet.</li>}
              </ul>
            </div>

            <div className="flex gap-2">
              <Link href={`/farms/map?farmId=${farm.id}`} className="btn-secondary text-xs py-2 px-3 flex-1"><MapPin size={14} />Digital Map</Link>
              <Link href="/farms" className="btn-primary text-xs py-2 px-3 flex-1">All farms</Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default function FarmAerialPage() {
  return (
    <Suspense fallback={null}>
      <AerialInner />
    </Suspense>
  )
}
