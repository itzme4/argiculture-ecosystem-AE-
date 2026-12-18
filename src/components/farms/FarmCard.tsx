'use client'

import Link from 'next/link'
import { MapPin, Layers, Droplets, Satellite } from 'lucide-react'
import FarmAerial from '@/components/farms/FarmAerial'
import Badge from '@/components/ui/Badge'
import type { Farm } from '@/types'

export default function FarmCard({ farm }: { farm: Farm }) {
  return (
    <div className="card-ae flex flex-col justify-between hover:border-brand-500/60 transition-all">
      <div>
        <Link href={`/farms/aerial?farmId=${farm.id}`} className="block -mx-1 -mt-1 mb-4 overflow-hidden rounded-ae-sm border border-[var(--border-color)] aspect-[4/3]" aria-label={`Open aerial view of ${farm.name}`}>
          <FarmAerial farm={farm} className="h-full w-full" />
        </Link>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">{farm.name}</h3>
          {farm.isDemo && <Badge variant="demo">DEMO DATA</Badge>}
        </div>

        <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5 mb-4">
          <MapPin size={13} className="text-brand-500 shrink-0" />
          {[farm.village, farm.mandal, farm.district].filter(Boolean).join(', ') ||
            'Andhra Pradesh'}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {farm.landSize && (
            <Badge variant="success">
              {farm.landSize} {farm.landUnit || 'Acres'}
            </Badge>
          )}
          {farm.soilType && (
            <Badge variant="default">
              <Layers size={11} />
              {farm.soilType}
            </Badge>
          )}
          {farm.waterSource && (
            <Badge variant="info">
              <Droplets size={11} />
              {farm.waterSource}
            </Badge>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border-color)] flex items-center gap-2">
        <Link href={`/farms/map?farmId=${farm.id}`} className="btn-secondary text-xs py-2 px-3 flex-1">
          <MapPin size={14} />
          Digital Map
        </Link>
        <Link href={`/farms/aerial?farmId=${farm.id}`} className="btn-primary text-xs py-2 px-3 flex-1">
          <Satellite size={14} />
          2D Aerial View
        </Link>
      </div>
    </div>
  )
}
