'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  ArrowRight,
  Sprout,
  Globe,
  Send,
  Languages,
  Sparkles,
  Box,
} from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AnimatedNumber from '@/components/ui/AnimatedNumber'
import Home3DPreview from '@/components/demo/Home3DPreview'
import GetAccessLink from '@/components/ui/GetAccessLink'
import FarmerAvatar from '@/components/ui/FarmerAvatar'
import FeaturesSection from '@/components/home/FeaturesSection'
import { MARQUEE_ITEMS } from '@/lib/features-data'
import { GOVERNMENT_SCHEMES } from '@/lib/schemes-data'

const STEPS = [
  {
    num: '01',
    title: 'Sign in with your email',
    description:
      'Accounts are created by invitation. Enter your email, type the one-time code we send you, and finish a short onboarding. No password to remember.',
  },
  {
    num: '02',
    title: 'Map & Configure Your Farm',
    description:
      'Add your farm details, draw your boundary on the digital map, and generate your custom 3D farm view.',
  },
  {
    num: '03',
    title: 'Farm Smarter Every Season',
    description:
      'Use AI crop advisory, weather alerts, disease protection guides, and scheme trackers in your language.',
  },
]

const SCHEME_HIGHLIGHTS = [
  {
    name: 'PM-KISAN',
    benefit: '₹6,000 / year',
    desc: 'Direct income support in 3 equal installments for eligible landholding farmer families.',
  },
  {
    name: 'PMFBY Crop Insurance',
    benefit: '1.5% – 2% Premium',
    desc: 'Comprehensive crop loss coverage against natural calamities, pests, and diseases.',
  },
  {
    name: 'Annadata Sukhibhava - PM-KISAN',
    benefit: '₹20,000 / year',
    desc: 'Andhra Pradesh farmer support (₹6,000 PM-KISAN + ₹14,000 state) paid in instalments. Replaced YSR Rythu Bharosa in 2025.',
  },
]

export default function LandingPage() {
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMsg, setContactMsg] = useState('')
  const sending = false

  // Static demo: no server. The message is not sent anywhere.
  const handleContact = (e: FormEvent) => {
    e.preventDefault()
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) {
      toast.error('Please fill in all contact fields')
      return
    }
    setContactName('')
    setContactEmail('')
    setContactMsg('')
    toast.success('Thank you! Access request noted (demo - nothing is sent or stored).')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* HERO SECTION */}
      <section
        className="ae-scene dark relative min-h-screen flex items-center pt-16 overflow-hidden"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="ae-grid-bg absolute inset-0" />
        </div>

        {/* Animated floating SVG leaves / elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { top: '18%', left: '8%', size: 42, delay: 0 },
            { top: '28%', right: '10%', size: 54, delay: 1.2 },
            { top: '65%', left: '12%', size: 36, delay: 0.6 },
            { top: '72%', right: '14%', size: 46, delay: 1.8 },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="absolute opacity-20"
              style={{ top: item.top, left: item.left, right: item.right }}
              animate={{ y: [-12, 12, -12], rotate: [-6, 6, -6] }}
              transition={{
                duration: 6 + idx,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: item.delay,
              }}
            >
              <svg width={item.size} height={item.size} viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 4 C14 14, 10 28, 24 44 C38 28, 34 14, 24 4 Z"
                  fill={idx % 2 === 0 ? '#4fb56a' : '#efb62e'}
                />
                <line x1="24" y1="8" x2="24" y2="42" stroke="#071507" strokeWidth="1.5" />
              </svg>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-600/40 bg-brand-950/60 text-brand-300 text-xs font-semibold mb-6">
                <Sprout size={14} className="text-gold-400" />
                Built for Andhra Pradesh Farmers
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
                Agriculture{' '}
                <span className="gradient-text-flow font-display italic">Ecosystem</span>
              </h1>

              <p className="mt-4 text-lg sm:text-xl text-gold-300 font-semibold">
                Smart Farming. Stronger Farmers. Safer Agriculture.
              </p>

              <p className="mt-4 text-brand-100/80 text-base sm:text-lg max-w-xl leading-relaxed">
                A complete 3D smart agriculture platform connecting farmers, landowners, workers,
                agricultural experts, government schemes, and mandi market
                intelligence in Telugu and English.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/dashboard" className="btn-primary text-base px-8 py-3.5">
                  Open Demo
                  <ArrowRight size={18} />
                </Link>
                <GetAccessLink className="btn-accent text-base px-8 py-3.5">
                  Get Access
                </GetAccessLink>
                <a
                  href="#features"
                  className="btn-secondary text-base px-8 py-3.5 !text-white !border-white/30 hover:!bg-white/10"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-brand-800/50">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white"><AnimatedNumber value={28} /></div>
                  <div className="text-xs sm:text-sm text-brand-300/80">AP Districts</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-gold-400"><AnimatedNumber value={GOVERNMENT_SCHEMES.length} />+</div>
                  <div className="text-xs sm:text-sm text-brand-300/80">Govt Schemes</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-red-400">3D + AI</div>
                  <div className="text-xs sm:text-sm text-brand-300/80">Smart Farm Tools</div>
                </div>
              </div>
            </motion.div>

            {/* Right: farmer mascot with floating feature chips */}
            <motion.div
              className="relative mx-auto flex w-full max-w-md items-end justify-center"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-6 top-10">
                <span className="ae-ring absolute inset-0 rounded-full border-2 border-brand-400/50" />
                <span className="ae-ring absolute inset-0 rounded-full border-2 border-gold-400/40" style={{ ['--ring' as string]: '1.6s' }} />
                <span className="absolute inset-4 rounded-full bg-gradient-to-b from-brand-500/35 via-brand-600/20 to-transparent blur-2xl" />
              </div>
              <div className="ae-bob relative z-10 w-[78%] sm:w-[72%]">
                <FarmerAvatar priority className="h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]" />
              </div>
              {[
                { text: 'Telugu · English · Hindi', icon: Languages, pos: 'left-0 top-[14%]', delay: '0s' },
                { text: 'AI farming advisor', icon: Sparkles, pos: 'right-0 top-[30%]', delay: '0.8s' },
                { text: '3D farm & paddy field', icon: Box, pos: 'left-0 bottom-[22%]', delay: '1.6s' },
                { text: 'Private farm data', icon: ShieldCheck, pos: 'right-0 bottom-[8%]', delay: '2.4s' },
              ].map(({ text, icon: Icon, pos, delay }) => (
                <span
                  key={text}
                  className={`ae-bob absolute z-20 ${pos} flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md`}
                  style={{ ['--bob' as string]: delay }}
                >
                  <Icon size={14} className="text-gold-300" />
                  {text}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-y border-[var(--glass-border)] bg-[var(--glass-bg)] py-3 backdrop-blur">
        <div className="ae-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((t, i) => (
            <span key={i} className="mx-6 whitespace-nowrap text-sm font-medium text-[var(--text-secondary)]">
              <span className="mr-3 text-gold-400">&#9670;</span>{t}
            </span>
          ))}
        </div>
      </div>

      <Home3DPreview />

      <FeaturesSection />

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white/25 dark:bg-white/[0.03] backdrop-blur-xl border-y border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="section-title">How Agriculture Ecosystem Works</h2>
            <p className="section-subtitle mt-3">
              No fabricated farms. Your land, your boundaries, your personalized insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <motion.div key={step.num} className="card-ae card-lift relative" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <span className="text-4xl font-extrabold text-gold-500/40">{step.num}</span>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNMENT SCHEMES PREVIEW */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="section-title">Government Schemes Portal</h2>
              <p className="section-subtitle mt-2">
                Central and Andhra Pradesh schemes with official portal links.
              </p>
            </div>
            <Link href="/schemes" className="btn-primary text-sm self-start">
              View All Schemes
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHEME_HIGHLIGHTS.map((s) => (
              <motion.div key={s.name} className="card-ae card-lift flex flex-col justify-between" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gold-500/15 text-gold-500 mb-3">
                    {s.benefit}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{s.name}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{s.desc}</p>
                </div>
                <Link
                  href="/schemes"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Check Eligibility <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGE SUPPORT & ABOUT */}
      <section id="about" className="py-20 bg-white/25 dark:bg-white/[0.03] backdrop-blur-xl border-y border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 mb-3">
                <Globe size={16} />
                Multilingual First
              </div>
              <h2 className="section-title">Designed in Telugu, English &amp; Hindi</h2>
              <p className="mt-4 text-[var(--text-muted)] leading-relaxed">
                Agriculture Ecosystem defaults to Telugu for Andhra Pradesh farmers and supports
                seamless switching between Telugu, English, and Hindi across dashboards, voice
                assistance, and crop terminology.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'తెలుగు', sub: 'Default (AP)' },
                { name: 'English', sub: 'Full Support' },
                { name: 'हिन्दी', sub: 'Full Support' },
              ].map((lang) => (
                <motion.div key={lang.name} className="card-ae card-lift text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                  <div className="text-xl font-bold text-[var(--text-primary)]">{lang.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">{lang.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle mt-2">
              Questions from farmer collectives, FPOs, or agriculture officers? Reach out to us.
            </p>
          </div>
          <form onSubmit={handleContact} className="card-ae space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-ae">Your Name</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  className="input-ae"
                  placeholder="Ravi Kumar"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              <div>
                <label className="label-ae">Email Address</label>
                <input
                  type="email"
                  className="input-ae"
                  required
                  placeholder="ravi@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="label-ae">Message</label>
              <textarea
                rows={4}
                className="input-ae"
                placeholder="How can we help your farm or FPO?"
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
              />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
              <Send size={16} />
              {sending ? 'Sending...' : 'Request Access'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}
