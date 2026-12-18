import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import AELogo from '@/components/ui/AELogo'
import PaddyField3D from '@/components/paddy/PaddyField3D'

export const metadata: Metadata = {
  title: 'Smart Covered Paddy Field (3D)',
  description:
    'Interactive 3D simulation of a covered paddy field: retractable rain cover, storm shields, drainage, spraying drone, soil and weather sensors and an AI advisor. Sensor values are simulated.',
}

export default function PaddyFieldPage() {
  return (
    <div className="ae-scene dark flex h-dvh flex-col">
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <AELogo size={32} variant="icon" />
          <span className="font-display hidden text-sm font-bold text-white sm:block">Agriculture Ecosystem</span>
        </Link>
        <p className="hidden text-xs text-brand-300/70 md:block">Simulation: all sensor values are generated from the 3D model, not real measurements.</p>
        <div className="flex items-center gap-2">
          <Link href="/demo" className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-brand-100 hover:text-white">
            <ArrowLeft size={14} /> Demo
          </Link>
          <Link href="/dashboard" className="btn-accent !px-5 !py-2 text-sm">Open Demo</Link>
        </div>
      </header>
      <main className="min-h-0 flex-1">
        <PaddyField3D />
      </main>
    </div>
  )
}
