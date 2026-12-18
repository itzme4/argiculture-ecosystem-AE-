/**
 * Andhra Pradesh reference data.
 * AP has had 28 districts since 1 Jan 2026 (Polavaram and Markapuram were added to the earlier 26).
 * Coordinates are approximate district-headquarters used for weather lookups.
 */
export interface ApDistrict {
  name: string
  lat: number
  lon: number
}

export const AP_DISTRICTS: ApDistrict[] = [
  { name: 'Alluri Sitharama Raju', lat: 18.08, lon: 82.67 },
  { name: 'Anakapalli', lat: 17.69, lon: 83.0 },
  { name: 'Anantapur', lat: 14.68, lon: 77.6 },
  { name: 'Annamayya', lat: 13.55, lon: 78.5 },
  { name: 'Bapatla', lat: 15.9, lon: 80.47 },
  { name: 'Chittoor', lat: 13.22, lon: 79.1 },
  { name: 'Dr. B.R. Ambedkar Konaseema', lat: 16.58, lon: 82.01 },
  { name: 'East Godavari', lat: 17.0, lon: 81.8 },
  { name: 'Eluru', lat: 16.71, lon: 81.1 },
  { name: 'Guntur', lat: 16.31, lon: 80.44 },
  { name: 'Kakinada', lat: 16.99, lon: 82.25 },
  { name: 'Krishna', lat: 16.18, lon: 81.14 },
  { name: 'Kurnool', lat: 15.83, lon: 78.04 },
  { name: 'Markapuram', lat: 15.74, lon: 79.27 },
  { name: 'Nandyal', lat: 15.48, lon: 78.48 },
  { name: 'NTR', lat: 16.51, lon: 80.65 },
  { name: 'Palnadu', lat: 16.24, lon: 80.05 },
  { name: 'Parvathipuram Manyam', lat: 18.78, lon: 83.43 },
  { name: 'Polavaram', lat: 17.44, lon: 81.77 },
  { name: 'Prakasam', lat: 15.5, lon: 80.05 },
  { name: 'Sri Potti Sriramulu Nellore', lat: 14.44, lon: 79.99 },
  { name: 'Sri Sathya Sai', lat: 14.17, lon: 77.81 },
  { name: 'Srikakulam', lat: 18.3, lon: 83.9 },
  { name: 'Tirupati', lat: 13.63, lon: 79.42 },
  { name: 'Visakhapatnam', lat: 17.69, lon: 83.22 },
  { name: 'Vizianagaram', lat: 18.11, lon: 83.4 },
  { name: 'West Godavari', lat: 16.54, lon: 81.52 },
  { name: 'YSR Kadapa', lat: 14.47, lon: 78.82 },
]

export const AP_DISTRICT_NAMES = AP_DISTRICTS.map((d) => d.name)

/** Older / informal names that users or older saved rows may still carry. */
const DISTRICT_ALIASES: Record<string, string> = {
  nellore: 'Sri Potti Sriramulu Nellore',
  kadapa: 'YSR Kadapa',
  cuddapah: 'YSR Kadapa',
  vijayawada: 'NTR',
  konaseema: 'Dr. B.R. Ambedkar Konaseema',
  'ntr district': 'NTR',
  'sri satya sai': 'Sri Sathya Sai',
  puttaparthi: 'Sri Sathya Sai',
}

export function findDistrict(name: string | null | undefined): ApDistrict | undefined {
  if (!name) return undefined
  const key = name.trim().toLowerCase()
  const alias = DISTRICT_ALIASES[key]
  const target = (alias ?? name).trim().toLowerCase()
  return AP_DISTRICTS.find((d) => d.name.toLowerCase() === target)
}

export const SOIL_TYPES = ['Red Soil', 'Black Cotton', 'Sandy', 'Loamy', 'Clay', 'Alluvial', 'Unknown']
export const WATER_SOURCES = ['Borewell', 'Canal', 'Rain-fed', 'Drip', 'Sprinkler', 'Tank', 'River', 'Unknown']
export const LAND_UNITS = ['Acres', 'Cents', 'Hectares', 'Guntas']
export const OWNERSHIP_TYPES = ['Own', 'Leased', 'Shared', 'Community']
