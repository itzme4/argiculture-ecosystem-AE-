import type { CropZone } from '@/types'

/** Clearly-labelled SAMPLE data. Nothing here is real, saved, or sent to any server. */
export const DEMO_ZONES: CropZone[] = [
  { id: 'd1', name: 'North Plot', cropType: 'Rice', color: '#2f9a50', x: -10, z: -10, width: 11, depth: 11 },
  { id: 'd2', name: 'East Plot', cropType: 'Cotton', color: '#80cf93', x: 10, z: -10, width: 10, depth: 10 },
  { id: 'd3', name: 'South Plot', cropType: 'Chilli', color: '#c8283a', x: -10, z: 5, width: 9, depth: 9 },
  { id: 'd4', name: 'West Plot', cropType: 'Groundnut', color: '#d9a014', x: 10, z: 5, width: 9, depth: 9 },
]
