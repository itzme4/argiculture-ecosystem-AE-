'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Box, Maximize2 } from 'lucide-react'

// The simulator (three.js + physics) is only downloaded once this section is about to scroll into view.
const PaddyField3D = dynamic(() => import('@/components/paddy/PaddyField3D'), {
  ssr: false,
  loading: () => <div className="h-full w-full skeleton" />,
})

/** Homepage section: the covered paddy field 3D model, live, instead of a plain sample land. */
export default function Home3DPreview() {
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
    <section id="demo" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-500">3D model</span>
          <h2 className="section-title mt-3">Smart covered paddy field, live in 3D</h2>
          <p className="section-subtitle mt-3">
            Drag to turn the model. Close the rain cover, switch on rain or night, send the spray drone. All sensor values are simulated from the model.
          </p>
        </div>

        <div ref={ref} className="mx-auto max-w-5xl">
          <div className="relative h-[560px] overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[radial-gradient(ellipse_at_50%_60%,rgba(47,154,80,0.22),transparent_65%)] shadow-2xl sm:h-[640px]">
            {visible ? (
              <PaddyField3D embed />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[var(--text-muted)]">
                <Box size={20} className="mr-2" /> Loading 3D model...
              </div>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">Simulation for illustration. Open the full simulator for wind tests, sensors and drone details.</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/paddy-field" className="btn-primary px-8 py-3.5 text-base">
            <Maximize2 size={18} /> Open full simulator
          </Link>
          <Link href="/demo" className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5 text-base">
            View Demo <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
