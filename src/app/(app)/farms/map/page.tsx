'use client'

import dynamic from 'next/dynamic'
import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AlertTriangle } from 'lucide-react'
import { useFarms } from '@/hooks/useFarms'
import FarmEmptyState from '@/components/farms/FarmEmptyState'
import type { GeoJSONPolygon } from '@/types'

const FarmMap = dynamic(() => import('@/components/farms/FarmMap'), {
  ssr: false,
  loading: () => <div className="h-[480px] skeleton rounded-2xl" />,
})

function FarmMapInner() {
  const { farms, loading, updateFarm } = useFarms()
  const queryId = useSearchParams().get('farmId')
  const [selectedFarmId, setSelectedFarmId] = useState<string>(queryId ?? '')

  const activeFarm = farms.find((f) => f.id === selectedFarmId) || farms[0]

  const handleSaveBoundary = async (geojson: GeoJSONPolygon, center: [number, number]) => {
    if (!activeFarm) return
    await updateFarm(activeFarm.id, { boundary_geojson: geojson, center_lng: center[0], center_lat: center[1] })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Digital Farm Map</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Mark your field boundary on the map.</p>
        </div>
        {farms.length > 1 && (
          <select className="input-ae max-w-xs" value={activeFarm?.id || ''} onChange={(e) => setSelectedFarmId(e.target.value)}>
            {farms.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        )}
      </div>

      <div className="p-3.5 rounded-xl border border-gold-500/40 bg-gold-500/10 flex items-center gap-3 text-xs text-gold-800 dark:text-gold-200">
        <AlertTriangle size={16} className="shrink-0" />
        <span>Boundaries are for farm planning only. They are not survey-grade and not a legal land record.</span>
      </div>

      {!loading && farms.length === 0 ? (
        <FarmEmptyState />
      ) : activeFarm ? (
        <div className="card-ae">
          <FarmMap key={activeFarm.id} initialBoundary={activeFarm.boundaryGeoJson} districtName={activeFarm.district} onSaveBoundary={handleSaveBoundary} />
        </div>
      ) : (
        <div className="skeleton h-[480px]" />
      )}
    </div>
  )
}

export default function FarmMapPage() {
  return (
    <Suspense fallback={null}>
      <FarmMapInner />
    </Suspense>
  )
}
