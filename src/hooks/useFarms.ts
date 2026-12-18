'use client'

import { create } from 'zustand'
import { useCallback } from 'react'
import { DEMO_FARMS } from '@/lib/static-data'
import type { Farm } from '@/types'

/** In-memory farm store seeded with static demo farms. Changes live until the page is refreshed. */
const useFarmStore = create<{ farms: Farm[]; set: (f: Farm[]) => void }>((set) => ({
  farms: DEMO_FARMS,
  set: (farms) => set({ farms }),
}))

// Accepts both camelCase and the old snake_case keys that some pages still send.
const KEY_MAP: Record<string, keyof Farm> = {
  farm_config_3d: 'farmConfig3d', boundary_geojson: 'boundaryGeoJson', center_lat: 'centerLat', center_lng: 'centerLng',
  land_size: 'landSize', land_unit: 'landUnit', soil_type: 'soilType', water_source: 'waterSource', ownership_type: 'ownershipType',
}

export function useFarms() {
  const farms = useFarmStore((s) => s.farms)
  const setFarms = useFarmStore((s) => s.set)

  const fetchFarms = useCallback(async () => {}, [])

  const addFarm = useCallback(
    async (d: {
      name: string; district?: string | null; mandal?: string | null; village?: string | null; landSize?: number | null
      landUnit?: string | null; soilType?: string | null; waterSource?: string | null; ownershipType?: string | null
    }) => {
      const now = new Date().toISOString()
      const farm: Farm = {
        id: `farm-${Date.now()}`, userId: 'demo-user', name: d.name, district: d.district ?? null, mandal: d.mandal ?? null, village: d.village ?? null,
        landSize: d.landSize ?? null, landUnit: d.landUnit ?? 'Acres', soilType: d.soilType ?? null, waterSource: d.waterSource ?? null,
        ownershipType: d.ownershipType ?? null, boundaryGeoJson: null, centerLat: null, centerLng: null, farmConfig3d: null,
        isDemo: true, createdAt: now, updatedAt: now,
      }
      setFarms([farm, ...useFarmStore.getState().farms])
      return farm
    },
    [setFarms]
  )

  const updateFarm = useCallback(
    async (id: string, updates: Record<string, unknown>) => {
      const patch: Record<string, unknown> = {}
      for (const [k, v] of Object.entries(updates)) patch[KEY_MAP[k] ?? k] = v
      setFarms(useFarmStore.getState().farms.map((f) => (f.id === id ? { ...f, ...patch, updatedAt: new Date().toISOString() } : f)))
    },
    [setFarms]
  )

  const deleteFarm = useCallback(
    async (id: string) => setFarms(useFarmStore.getState().farms.filter((f) => f.id !== id)),
    [setFarms]
  )

  return { farms, loading: false, error: null as string | null, fetchFarms, addFarm, updateFarm, deleteFarm }
}
