import type { CropZone, Farm, FarmStructure } from '@/types'

/**
 * 2D aerial (drone-style) view of a farm, drawn as SVG. Replaces the old 3D farm view in MVP 2.
 * Every crop has its own field texture: paddy rows, cotton with white bolls, chilli with red fruit,
 * maize rows with tassels, sugarcane stripes, banana canopies, turmeric leaves, groundnut cover.
 * Only the farm's own zones and structures are drawn (no invented fields).
 */

export const CROP_INFO: Record<string, { te: string; swatch: string }> = {
  Rice: { te: 'వరి', swatch: '#5cae3e' },
  Cotton: { te: 'పత్తి', swatch: '#e9efe2' },
  Chilli: { te: 'మిరప', swatch: '#d2312f' },
  Maize: { te: 'మొక్కజొన్న', swatch: '#d9b848' },
  Sugarcane: { te: 'చెరకు', swatch: '#8cc153' },
  Banana: { te: 'అరటి', swatch: '#2f7d32' },
  Turmeric: { te: 'పసుపు', swatch: '#7fb94e' },
  Groundnut: { te: 'వేరుశనగ', swatch: '#a8c95a' },
  Other: { te: 'ఇతర', swatch: '#5e9c3f' },
}

const SOIL: Record<string, string> = {
  'Black Cotton': '#3b2a1f',
  'Red Soil': '#8e4426',
  Sandy: '#c9a97a',
  Alluvial: '#7a5a3a',
}

function cropKey(c: string) {
  return c in CROP_INFO ? c : 'Other'
}

/** The farm is drawn as one 80 x 60 parcel. Crop plots tile the whole parcel (area follows each plot's relative size). */
const PW = 80
const PH = 60
interface Rect { x: number; y: number; w: number; h: number }

function tile(zones: CropZone[], r: Rect, out: Map<string, Rect>) {
  if (zones.length === 1) { out.set(zones[0].id, r); return }
  const area = (z: CropZone) => Math.max(1, z.width * z.depth)
  const total = zones.reduce((n, z) => n + area(z), 0)
  let acc = 0, cut = 1
  for (let i = 0; i < zones.length - 1; i++) {
    acc += area(zones[i]); cut = i + 1
    if (acc >= total / 2) break
  }
  const a = zones.slice(0, cut), b = zones.slice(cut)
  const fa = a.reduce((n, z) => n + area(z), 0) / total
  if (r.w >= r.h) {
    tile(a, { x: r.x, y: r.y, w: r.w * fa, h: r.h }, out)
    tile(b, { x: r.x + r.w * fa, y: r.y, w: r.w * (1 - fa), h: r.h }, out)
  } else {
    tile(a, { x: r.x, y: r.y, w: r.w, h: r.h * fa }, out)
    tile(b, { x: r.x, y: r.y + r.h * fa, w: r.w, h: r.h * (1 - fa) }, out)
  }
}

const STRUCT_ORDER: Record<FarmStructure['type'], number> = { building: 0, well: 1, pump: 2, equipment: 3, tree: 4 }
const STRUCT_SCALE: Record<FarmStructure['type'], number> = { building: 1.4, well: 1.6, pump: 1.6, equipment: 1.6, tree: 1.1 }

function Defs() {
  return (
    <defs>
      {/* Paddy: bright green with fine planting rows and water glints */}
      <pattern id="ae-rice" width="0.9" height="0.9" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="0.9" height="0.9" fill="#4f9d3a" />
        <rect x="0.34" width="0.22" height="0.9" fill="#7cc65a" />
        <circle cx="0.12" cy="0.2" r="0.07" fill="#2f6b2a" />
        <circle cx="0.75" cy="0.66" r="0.07" fill="#9fdc7a" opacity=".8" />
      </pattern>
      {/* Cotton: green rows with white bolls */}
      <pattern id="ae-cotton" width="1.1" height="1.1" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="1.1" height="1.1" fill="#4d8c39" />
        <rect x="0.4" width="0.3" height="1.1" fill="#3a7a2b" />
        <circle cx="0.55" cy="0.25" r="0.14" fill="#fbfbf6" />
        <circle cx="0.4" cy="0.75" r="0.11" fill="#f3f3ea" />
        <circle cx="0.72" cy="0.85" r="0.1" fill="#fbfbf6" />
      </pattern>
      {/* Chilli: dark green bushes with red fruit */}
      <pattern id="ae-chilli" width="1" height="1" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="1" height="1" fill="#5a9a38" />
        <ellipse cx="0.5" cy="0.5" rx="0.34" ry="0.42" fill="#3f7f2b" />
        <circle cx="0.4" cy="0.35" r="0.09" fill="#d62b2b" />
        <circle cx="0.62" cy="0.6" r="0.08" fill="#e23b2f" />
        <circle cx="0.5" cy="0.78" r="0.06" fill="#c8242a" />
      </pattern>
      {/* Maize: wide dark rows with golden tassels */}
      <pattern id="ae-maize" width="1.2" height="0.8" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="1.2" height="0.8" fill="#4a8a30" />
        <rect y="0.1" width="1.2" height="0.34" fill="#2f6e22" />
        <circle cx="0.3" cy="0.27" r="0.09" fill="#dcbf52" />
        <circle cx="0.85" cy="0.27" r="0.09" fill="#d4b248" />
        <rect y="0.56" width="1.2" height="0.1" fill="#6aa745" opacity=".7" />
      </pattern>
      {/* Sugarcane: dense long strips */}
      <pattern id="ae-sugarcane" width="0.7" height="0.7" patternUnits="userSpaceOnUse" patternTransform="rotate(18) scale(1.4)">
        <rect width="0.7" height="0.7" fill="#4a8b2f" />
        <rect width="0.22" height="0.7" fill="#8ac24e" />
        <rect x="0.38" width="0.1" height="0.7" fill="#2f6a20" />
      </pattern>
      {/* Banana: round canopies on soil */}
      <pattern id="ae-banana" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="2.6" height="2.6" fill="#6b4a2b" />
        <circle cx="1.3" cy="1.3" r="1.05" fill="#2f7d32" />
        <path d="M1.3 1.3 L2.2 0.7 M1.3 1.3 L2.3 1.5 M1.3 1.3 L1.8 2.3 M1.3 1.3 L0.6 2.2 M1.3 1.3 L0.3 1.2 M1.3 1.3 L0.7 0.4" stroke="#58a84e" strokeWidth="0.18" strokeLinecap="round" />
        <circle cx="1.3" cy="1.3" r="0.18" fill="#1f5a24" />
      </pattern>
      {/* Turmeric: broad light leaves in rows */}
      <pattern id="ae-turmeric" width="1" height="1" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="1" height="1" fill="#6fae48" />
        <ellipse cx="0.3" cy="0.5" rx="0.2" ry="0.42" fill="#4f9a3a" transform="rotate(-20 0.3 0.5)" />
        <ellipse cx="0.72" cy="0.5" rx="0.2" ry="0.42" fill="#86c25c" transform="rotate(20 0.72 0.5)" />
      </pattern>
      {/* Groundnut: low dense cover */}
      <pattern id="ae-groundnut" width="0.6" height="0.6" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="0.6" height="0.6" fill="#78a640" />
        <circle cx="0.15" cy="0.15" r="0.13" fill="#9cc656" />
        <circle cx="0.45" cy="0.42" r="0.14" fill="#5f9235" />
      </pattern>
      <pattern id="ae-other" width="0.8" height="0.8" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
        <rect width="0.8" height="0.8" fill="#5e9c3f" />
        <circle cx="0.2" cy="0.2" r="0.1" fill="#7bbb55" />
        <circle cx="0.6" cy="0.6" r="0.1" fill="#4a8630" />
      </pattern>
      <radialGradient id="ae-tree" cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor="#68b04f" />
        <stop offset="1" stopColor="#245d27" />
      </radialGradient>
      <linearGradient id="ae-canal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7cc2dc" />
        <stop offset="1" stopColor="#3b87ad" />
      </linearGradient>
      <radialGradient id="ae-vignette" cx="50%" cy="50%" r="75%">
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.28" />
      </radialGradient>
      <filter id="ae-shadow" x="-20%" y="-20%" width="150%" height="150%">
        <feDropShadow dx="0.35" dy="0.45" stdDeviation="0.35" floodColor="#000" floodOpacity="0.4" />
      </filter>
    </defs>
  )
}

function Field({ z, r, i, labels }: { z: CropZone; r: Rect; i: number; labels: boolean }) {
  const key = cropKey(z.cropType).toLowerCase()
  const id = `ae-clip-${z.id}`
  const g = 0.7
  const x = r.x + g, y = r.y + g, w = r.w - 2 * g, h = r.h - 2 * g
  const cx = x + w / 2, cy = y + h / 2
  const big = Math.max(w, h) * 1.5
  const turn = i % 2 === 1 ? 90 : 0
  const fs = Math.min(2.1, (w - 2) / (Math.max(z.name.length, z.cropType.length) * 0.62))
  const tw = Math.min(w - 1, Math.max(z.name.length, z.cropType.length) * fs * 0.62 + 3)
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={0.8} /></clipPath>
      <rect x={x - 0.5} y={y - 0.5} width={w + 1} height={h + 1} rx={1.1} fill="#a98a5a" filter="url(#ae-shadow)" />
      <g clipPath={`url(#${id})`}>
        <rect x={cx - big / 2} y={cy - big / 2} width={big} height={big} fill={`url(#ae-${key})`} transform={turn ? `rotate(${turn} ${cx} ${cy})` : undefined} />
        <rect x={x} y={y} width={w} height={h} fill="#fff" opacity="0.05" />
      </g>
      {labels && (
        <g>
          <rect x={cx - tw / 2} y={cy - 2.6} width={tw} height={5.2} rx={1.4} fill="#04140a" opacity="0.74" />
          <text x={cx} y={cy - 0.2} textAnchor="middle" fontSize={fs} fontWeight={700} fill="#fff">{z.name}</text>
          <text x={cx} y={cy + 1.9} textAnchor="middle" fontSize={fs * 0.76} fill="#e6f2d8">{z.cropType}</text>
        </g>
      )}
    </g>
  )
}

function Structure({ s }: { s: FarmStructure }) {
  if (s.type === 'building') {
    return (
      <g transform={`rotate(${s.rotation} ${s.x} ${s.z})`} filter="url(#ae-shadow)">
        <rect x={s.x - 2.4} y={s.z - 1.8} width={4.8} height={3.6} fill="#b5543a" stroke="#7a3322" strokeWidth={0.15} />
        <rect x={s.x - 2.4} y={s.z - 1.8} width={4.8} height={1.8} fill="#c8664a" />
        <line x1={s.x - 2.4} y1={s.z} x2={s.x + 2.4} y2={s.z} stroke="#7a3322" strokeWidth={0.2} />
      </g>
    )
  }
  if (s.type === 'tree') {
    return (
      <g filter="url(#ae-shadow)">
        <circle cx={s.x} cy={s.z} r={1.7} fill="url(#ae-tree)" />
        <circle cx={s.x - 0.5} cy={s.z - 0.5} r={0.7} fill="#8ccb6a" opacity="0.6" />
      </g>
    )
  }
  if (s.type === 'well') {
    return (
      <g filter="url(#ae-shadow)">
        <circle cx={s.x} cy={s.z} r={1} fill="#9a9a94" />
        <circle cx={s.x} cy={s.z} r={0.65} fill="#2c78a0" />
      </g>
    )
  }
  if (s.type === 'pump') {
    return (
      <g filter="url(#ae-shadow)">
        <rect x={s.x - 0.55} y={s.z - 0.55} width={1.1} height={1.1} rx={0.15} fill="#c8283a" />
        <circle cx={s.x} cy={s.z} r={0.22} fill="#3a3a3a" />
      </g>
    )
  }
  return (
    <g transform={`rotate(${s.rotation} ${s.x} ${s.z})`} filter="url(#ae-shadow)">
      <rect x={s.x - 1.1} y={s.z - 0.6} width={2.2} height={1.2} rx={0.2} fill="#2f9a50" />
      <rect x={s.x - 1.35} y={s.z - 0.85} width={0.5} height={0.45} fill="#222" />
      <rect x={s.x + 0.85} y={s.z - 0.85} width={0.5} height={0.45} fill="#222" />
      <rect x={s.x - 1.35} y={s.z + 0.4} width={0.5} height={0.45} fill="#222" />
      <rect x={s.x + 0.85} y={s.z + 0.4} width={0.5} height={0.45} fill="#222" />
    </g>
  )
}

export default function FarmAerial({
  farm,
  labels = false,
  className = '',
}: {
  farm: Pick<Farm, 'name' | 'soilType' | 'waterSource' | 'farmConfig3d'>
  labels?: boolean
  className?: string
}) {
  const zones = farm.farmConfig3d?.cropZones ?? []
  const structures = [...(farm.farmConfig3d?.structures ?? [])].sort((a, b) => STRUCT_ORDER[a.type] - STRUCT_ORDER[b.type])
  const soil = SOIL[farm.soilType ?? ''] ?? '#6b4a2b'
  const canal = /canal/i.test(farm.waterSource ?? '')
  const yard = structures.length > 0
  const area: Rect = { x: 1.5, y: 1.5, w: (yard ? 60 : PW - 3), h: PH - 3 - (canal ? 4.5 : 0) }
  const rects = new Map<string, Rect>()
  if (zones.length) tile(zones, area, rects)

  return (
    <svg viewBox={`0 0 ${PW} ${PH}`} className={className} role="img" aria-label={`2D aerial view of ${farm.name}`} preserveAspectRatio="xMidYMid slice">
      <Defs />
      <pattern id="ae-soiltex" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
        <circle cx="0.12" cy="0.12" r="0.05" fill="#000" />
        <circle cx="0.37" cy="0.34" r="0.04" fill="#fff" />
      </pattern>
      <rect width={PW} height={PH} fill={soil} />
      <rect width={PW} height={PH} fill="url(#ae-soiltex)" opacity="0.25" />

      {canal && (
        <g>
          <rect x={0} y={PH - 4} width={PW} height={4} fill="url(#ae-canal)" />
          <path d={`M0 ${PH - 2} q ${PW / 8} -1 ${PW / 4} 0 t ${PW / 4} 0 t ${PW / 4} 0 t ${PW / 4} 0`} stroke="#d7f1fb" strokeWidth={0.3} fill="none" opacity="0.8" />
        </g>
      )}

      {zones.map((z, i) => {
        const r = rects.get(z.id)
        return r ? <Field key={z.id} z={z} r={r} i={i} labels={labels} /> : null
      })}

      {yard && (
        <g>
          <rect x={62.5} y={1.5} width={PW - 64} height={PH - 3 - (canal ? 4.5 : 0)} rx={1.5} fill="#b79d70" opacity="0.55" />
          <rect x={62.5} y={PH / 2 - 3.5} width={PW - 64} height={1.6} fill="#8c7650" opacity="0.5" />
          {structures.map((s, i) => {
            const col = i % 2, row = Math.floor(i / 2)
            const px = 67.6 + col * 8.8
            const py = 7 + row * 12
            const k = STRUCT_SCALE[s.type]
            return (
              <g key={s.id} transform={`translate(${px} ${py}) scale(${k})`}>
                <Structure s={{ ...s, x: 0, z: 0 }} />
              </g>
            )
          })}
        </g>
      )}

      <rect width={PW} height={PH} fill="url(#ae-vignette)" />
    </svg>
  )
}
