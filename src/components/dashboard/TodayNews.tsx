'use client'

import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { TODAY_NEWS, type NewsItem } from '@/lib/news-data'

type Crop = NonNullable<NewsItem['crop']>

const CROP_ART: Record<Crop, { bg: string; a: string; b: string }> = {
  Rice: { bg: '#cfe8b4', a: '#4f9d3a', b: '#8ccf5f' },
  Chilli: { bg: '#f3d6c8', a: '#c9302c', b: '#4f8f33' },
  Cotton: { bg: '#e3ecd6', a: '#f7f7f0', b: '#4d8c39' },
  Maize: { bg: '#efe4b6', a: '#d9b848', b: '#3f7f2e' },
}

/** Newspaper-cutting style thumbnail drawn in SVG when no photo is supplied. */
function NewsArt({ crop }: { crop: Crop }) {
  const c = CROP_ART[crop]
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="160" height="100" fill={c.bg} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <path d={`M${10 + i * 26} 100 C ${14 + i * 26} 60 ${4 + i * 26} 40 ${12 + i * 26} 20`} stroke={c.b} strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx={12 + i * 26} cy={18} r="6" fill={c.a} />
          <circle cx={20 + i * 26} cy={44} r="4" fill={c.a} opacity=".85" />
        </g>
      ))}
    </svg>
  )
}

export default function TodayNews() {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section className="card-ae" aria-labelledby="today-news-title">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-ae-sm bg-gold-500/15 text-gold-500 flex items-center justify-center">
            <Newspaper size={18} />
          </div>
          <div>
            <h2 id="today-news-title" className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              Today&apos;s News <span className="font-normal text-sm text-[var(--text-muted)]">నేటి వార్తలు</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">{today}</p>
          </div>
        </div>
        <Badge variant="demo">DEMO NEWS</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TODAY_NEWS.map((n) => (
          <Link
            key={n.id}
            href={n.href}
            className="group flex gap-3 p-3 rounded-ae-sm border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-brand-500/60 transition-colors"
          >
            <div className="w-24 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-[var(--border-color)] aspect-[4/5] bg-white">
              {n.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={n.image} alt={n.title} className="h-full w-full object-contain" loading="lazy" />
              ) : (
                <NewsArt crop={n.crop ?? 'Rice'} />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="success">{n.tag}</Badge>
                <span className="text-[10px] text-[var(--text-muted)] truncate">{n.source}</span>
              </div>
              <h3 className="text-sm font-bold leading-snug text-[var(--text-primary)] group-hover:text-brand-500 transition-colors">{n.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">{n.te}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{n.summary}</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-[var(--text-muted)] flex items-center gap-1">
        Agriculture stories from the newspaper clippings. <ArrowRight size={11} /> Tap a story to explore related information.
      </p>
    </section>
  )
}
