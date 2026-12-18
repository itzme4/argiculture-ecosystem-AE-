'use client'

import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

type Cat = 'All' | 'Fields' | 'Machinery' | 'Spraying'

const PHOTOS: { src: string; title: string; desc: string; cat: Exclude<Cat, 'All'> }[] = [
  { src: '/images/demo/field-paddy.jpeg', title: 'Paddy Field', desc: 'Healthy paddy ready for monitoring', cat: 'Fields' },
  { src: '/images/demo/field-maize.jpeg', title: 'Maize Rows', desc: 'Even crop rows seen from above', cat: 'Fields' },
  { src: '/images/demo/field-wheat.jpeg', title: 'Young Crop Field', desc: 'Early growth stage field', cat: 'Fields' },
  { src: '/images/demo/field-ploughed.jpeg', title: 'Ploughed Land', desc: 'Land prepared for sowing', cat: 'Fields' },
  { src: '/images/demo/equipment-guide.jpeg', title: 'Essential Equipment', desc: 'Tractors, ploughs and seeders', cat: 'Machinery' },
  { src: '/images/demo/boom-sprayer.jpeg', title: 'Self-Propelled Boom Sprayer', desc: 'High-clearance sprayer for tall crops', cat: 'Machinery' },
  { src: '/images/demo/drone-spray.jpeg', title: 'Spray Drone', desc: 'Drone spraying crop rows evenly', cat: 'Spraying' },
  { src: '/images/demo/sprayer-types.jpeg', title: 'Types of Spray Machines', desc: 'Hand, knapsack, tractor, air blast, drone', cat: 'Spraying' },
]

const CATS: Cat[] = ['All', 'Fields', 'Machinery', 'Spraying']

export default function DemoGallery() {
  const [cat, setCat] = useState<Cat>('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = cat === 'All' ? PHOTOS : PHOTOS.filter((p) => p.cat === cat)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % list.length))
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, list.length])

  const current = open !== null ? list[open] : null

  return (
    <div className="card-ae">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">Fields &amp; Machinery Gallery</h2>
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                cat === c
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {list.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setOpen(i)}
            className="group relative overflow-hidden rounded-ae-sm border border-[var(--border-color)] text-left aspect-[4/3]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent">
              <div className="text-xs font-bold text-white leading-tight">{p.title}</div>
              <div className="text-[10px] text-white/70 leading-tight mt-0.5 hidden sm:block">{p.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center"
          >
            <X size={20} />
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open! - 1 + list.length) % list.length) }}
            className="absolute left-3 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open! + 1) % list.length) }}
            className="absolute right-3 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center"
          >
            <ChevronRight size={22} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} className="w-full max-h-[75vh] object-contain rounded-xl" />
            <div className="text-center mt-3 text-white">
              <div className="font-bold">{current.title}</div>
              <div className="text-sm text-white/70">{current.desc}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
