'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Box, Maximize2 } from 'lucide-react'

// three.js + physics download only when this card is about to scroll into view.
const PaddyField3D = dynamic(() => import('@/components/paddy/PaddyField3D'), {
  ssr: false,
  loading: () => <div className="h-full w-full skeleton" />,
})

/** Dashboard card: the smart covered paddy field 3D model, transparent background, no big ground plane. */
export default function Dashboard3DModel() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return setVisible(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '250px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="card-ae" aria-labelledby="dash-3d-title">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-ae-sm bg-brand-500/15 text-brand-500 flex items-center justify-center">
            <Box size={18} />
          </div>
          <div>
            <h2 id="dash-3d-title" className="text-lg font-bold text-[var(--text-primary)]">Smart Covered Paddy Field (3D)</h2>
            <p className="text-xs text-[var(--text-muted)]">Drag to turn. Rain cover, rain, night and spray drone controls are inside the model.</p>
          </div>
        </div>
        <Link href="/paddy-field" className="btn-secondary text-xs !py-2 !px-3">
          <Maximize2 size={14} /> Full simulator
        </Link>
      </div>
      <div
        ref={ref}
        className="relative h-[460px] sm:h-[540px] overflow-hidden rounded-ae-sm border border-[var(--border-color)] bg-[radial-gradient(ellipse_at_50%_60%,rgba(47,154,80,0.22),transparent_65%)]"
      >
        {visible ? (
          <PaddyField3D embed />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[var(--text-muted)]">
            <Box size={20} className="mr-2" /> Loading 3D model...
          </div>
        )}
      </div>
      <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">Simulation for illustration. Sensor values are generated from the model.</p>
    </section>
  )
}
