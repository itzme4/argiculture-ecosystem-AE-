import type { Farm, GeoJSONPolygon, Farm3DConfig } from '@/types'

/** Maps a snake_case `farms` row to the camelCase Farm model (v1 cast rows directly and lost every field). */
export function mapRowToFarm(row: Record<string, unknown>): Farm {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    name: String(row.name),
    district: (row.district as string | null) ?? null,
    mandal: (row.mandal as string | null) ?? null,
    village: (row.village as string | null) ?? null,
    landSize: row.land_size == null ? null : Number(row.land_size),
    landUnit: (row.land_unit as string | null) ?? 'Acres',
    soilType: (row.soil_type as string | null) ?? null,
    waterSource: (row.water_source as string | null) ?? null,
    ownershipType: (row.ownership_type as string | null) ?? null,
    boundaryGeoJson: (row.boundary_geojson as GeoJSONPolygon | null) ?? null,
    centerLat: row.center_lat == null ? null : Number(row.center_lat),
    centerLng: row.center_lng == null ? null : Number(row.center_lng),
    farmConfig3d: (row.farm_config_3d as Farm3DConfig | null) ?? null,
    isDemo: Boolean(row.is_demo),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }
}

/** Approximate polygon area in square metres (equirectangular projection; fine for farm-size polygons). */
export function polygonAreaSqm(ring: [number, number][]): number {
  if (ring.length < 3) return 0
  const R = 6378137
  const lat0 = (ring.reduce((s, p) => s + p[1], 0) / ring.length) * (Math.PI / 180)
  const pts = ring.map(([lng, lat]) => [
    R * ((lng * Math.PI) / 180) * Math.cos(lat0),
    R * ((lat * Math.PI) / 180),
  ])
  let sum = 0
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % pts.length]
    sum += x1 * y2 - x2 * y1
  }
  return Math.abs(sum) / 2
}

export function sqmToAcres(sqm: number) {
  return sqm / 4046.8564224
}
export function sqmToHectares(sqm: number) {
  return sqm / 10000
}
