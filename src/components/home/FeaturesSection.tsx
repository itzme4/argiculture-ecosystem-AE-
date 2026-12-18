'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { FEATURE_GROUPS } from '@/lib/features-data'

const ACCENTS = ['bg-brand-100 text-brand-700', 'bg-gold-100 text-gold-700', 'bg-rose-100 text-rose-700', 'bg-sky-100 text-sky-700', 'bg-teal-100 text-teal-700']

export default function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden bg-gradient-to-b from-brand-800 via-brand-700 to-brand-900 py-20 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="ae-grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-gold-400/20 blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block rounded-full border border-gold-300/60 bg-gold-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-200">Features</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Everything the platform does, in plain words</h2>
          <p className="mt-3 text-base text-brand-100/90">15 tools in 5 groups. Sign in to use them with your own farm, or open the demo to see them first.</p>
        </div>

        <nav aria-label="Feature groups" className="mb-10 flex flex-wrap justify-center gap-2">
          {FEATURE_GROUPS.map((g) => (
            <a key={g.id} href={`#feat-${g.id}`} className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white hover:text-brand-800">
              {g.title}
            </a>
          ))}
        </nav>

        <div className="space-y-14">
          {FEATURE_GROUPS.map((group, gi) => (
            <div key={group.id} id={`feat-${group.id}`} className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{group.title}</h3>
                  <p className="text-sm text-brand-100/80">{group.blurb}</p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white">{group.features.length} {group.features.length === 1 ? 'tool' : 'tools'}</span>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.features.map((f, i) => {
                  const Icon = f.icon
                  return (
                    <motion.article
                      key={f.title}
                      className="card-lift flex flex-col rounded-ae border border-white/70 bg-white p-6 text-slate-800 shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ delay: i * 0.06, duration: 0.5 }}
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-ae-sm ${ACCENTS[gi % ACCENTS.length]}`}>
                          <Icon size={24} />
                        </div>
                        {f.tag && <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[11px] font-bold text-gold-700">{f.tag}</span>}
                      </div>
                      <h4 className="mb-1.5 text-lg font-bold text-brand-900">{f.title}</h4>
                      <p className="text-sm leading-relaxed text-slate-600">{f.description}</p>
                      <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                        {f.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-600" />{b}</li>
                        ))}
                      </ul>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard" className="btn-accent text-base px-8 py-3.5">Open Demo <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  )
}
