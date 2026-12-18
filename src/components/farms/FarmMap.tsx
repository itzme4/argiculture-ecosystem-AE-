'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Save, RotateCcw, Undo2 } from 'lucide-react'
import toast from 'react-hot-toast'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { Map as MapLibreMap, GeoJSONSource } from 'maplibre-gl'
import type { GeoJSONPolygon } from '@/types'
import { polygonAreaSqm, sqmToAcres, sqmToHectares } from '@/lib/farm'
import { findDistrict } from '@/lib/ap-data'

interface FarmMapProps {
  initialBoundary?: GeoJSONPolygon | null
  districtName?: string | null
  onSaveBoundary?: (geojson: GeoJSONPolygon, center: [number, number], areaSqm: number) => Promise<void>
}

type Pt = [number, number]

function styleUrl() {
  const key = process.env.NEXT_PUBLIC_MAPTILER_KEY
  if (key && !key.includes('your-')) return `https://api.maptiler.com/maps/hybrid/style.json?key=${key}`
  // Free, key-less vector tiles with street/village detail (v1's demotiles style only drew country outlines).
  return 'https://tiles.openfreemap.org/styles/liberty'
}

function toGeoJSON(points: Pt[]) {
  const features: GeoJSON.Feature[] = points.map((p) => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: p } }))
  if (points.length >= 2) features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: points.length >= 3 ? [...points, points[0]] : points } })
  if (points.length >= 3) features.push({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[...points, points[0]]] } })
  return { type: 'FeatureCollection', features } as GeoJSON.FeatureCollection
}

export default function FarmMap({ initialBoundary, districtName, onSaveBoundary }: FarmMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const [points, setPoints] = useState<Pt[]>(() =>
    initialBoundary?.coordinates?.[0] ? initialBoundary.coordinates[0].slice(0, -1).map((c) => [c[0], c[1]] as Pt) : []
  )
  const pointsRef = useRef(points)
  useEffect(() => {
    pointsRef.current = points
  }, [points])
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    let map: MapLibreMap | null = null
    ;(async () => {
      try {
        const maplibregl = await import('maplibre-gl')
        if (cancelled || !containerRef.current) return
        const d = findDistrict(districtName)
        const start: Pt = pointsRef.current[0] ?? (d ? [d.lon, d.lat] : [80.0, 16.0])
        map = new maplibregl.Map({ container: containerRef.current, style: styleUrl(), center: start, zoom: pointsRef.current.length ? 16 : d ? 11 : 6.5 })
        map.addControl(new maplibregl.NavigationControl(), 'top-right')
        map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: false }), 'top-right')

        map.on('load', () => {
          if (!map || cancelled) return
          map.addSource('boundary', { type: 'geojson', data: toGeoJSON(pointsRef.current) })
          map.addLayer({ id: 'boundary-fill', type: 'fill', source: 'boundary', filter: ['==', '$type', 'Polygon'], paint: { 'fill-color': '#d9a014', 'fill-opacity': 0.3 } })
          map.addLayer({ id: 'boundary-line', type: 'line', source: 'boundary', filter: ['==', '$type', 'LineString'], paint: { 'line-color': '#f7cb5a', 'line-width': 3 } })
          map.addLayer({ id: 'boundary-pts', type: 'circle', source: 'boundary', filter: ['==', '$type', 'Point'], paint: { 'circle-radius': 6, 'circle-color': '#9b111e', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } })
          if (pointsRef.current.length >= 3) {
            const b = new maplibregl.LngLatBounds(pointsRef.current[0], pointsRef.current[0])
            pointsRef.current.forEach((p) => b.extend(p))
            map.fitBounds(b, { padding: 60, duration: 0, maxZoom: 18 })
          }
          setReady(true)
        })
        map.on('click', (e) => {
          setPoints((prev) => [...prev, [Number(e.lngLat.lng.toFixed(6)), Number(e.lngLat.lat.toFixed(6))]])
        })
        map.on('error', (e) => {
          if (!map?.loaded() && !cancelled) console.warn('[map]', e.error?.message)
        })
        mapRef.current = map
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()
    return () => {
      cancelled = true
      mapRef.current = null
      map?.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const src = mapRef.current?.getSource('boundary') as GeoJSONSource | undefined
    src?.setData(toGeoJSON(points))
  }, [points, ready])

  const areaSqm = useMemo(() => polygonAreaSqm(points), [points])

  const handleSave = async () => {
    if (points.length < 3) return toast.error('Place at least 3 boundary points on the map')
    setSaving(true)
    try {
      const geojson: GeoJSONPolygon = { type: 'Polygon', coordinates: [[...points, points[0]]] }
      const cLng = points.reduce((s, p) => s + p[0], 0) / points.length
      const cLat = points.reduce((s, p) => s + p[1], 0) / points.length
      await onSaveBoundary?.(geojson, [cLng, cLat], areaSqm)
      toast.success('Farm boundary saved!')
    } catch {
      toast.error('Failed to save boundary')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--text-muted)]">Tap the map to add corner points of your field ({points.length} placed). Zoom in for accuracy.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPoints((p) => p.slice(0, -1))} disabled={!points.length} className="btn-secondary text-xs !py-2 !px-3"><Undo2 size={14} />Undo</button>
          <button type="button" onClick={() => setPoints([])} disabled={!points.length} className="btn-secondary text-xs !py-2 !px-3"><RotateCcw size={14} />Clear</button>
          <button type="button" disabled={saving || points.length < 3} onClick={handleSave} className="btn-primary text-xs !py-2 !px-4"><Save size={14} />{saving ? 'Saving...' : 'Save Boundary'}</button>
        </div>
      </div>

      {failed ? (
        <div className="h-96 rounded-2xl border border-[var(--border-color)] flex items-center justify-center p-6 text-center glass">
          <p className="text-sm text-[var(--text-muted)]">The map could not be loaded. Check your internet connection and try again.</p>
        </div>
      ) : (
        <div className="relative h-[480px] w-full rounded-2xl overflow-hidden border border-[var(--glass-border)] shadow-ae-glass">
          <div ref={containerRef} className="w-full h-full" />
          {!ready && <div className="absolute inset-0 skeleton flex items-center justify-center text-sm text-[var(--text-muted)]">Loading map...</div>}
        </div>
      )}

      {points.length >= 3 && (
        <div className="p-3 rounded-xl glass text-xs text-[var(--text-secondary)] flex flex-wrap gap-x-6 gap-y-1">
          <span><strong>Approx. area:</strong> {sqmToAcres(areaSqm).toFixed(2)} acres</span>
          <span>{sqmToHectares(areaSqm).toFixed(2)} hectares</span>
          <span>{(areaSqm / 4046.8564224 * 100).toFixed(0)} cents</span>
        </div>
      )}
    </div>
  )
}
