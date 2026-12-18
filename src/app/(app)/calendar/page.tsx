'use client'

import { CalendarDays } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const SEASONS = [
  {
    name: 'Kharif (Monsoon Season)',
    months: 'June – November',
    crops: 'Paddy, Cotton, Chilli, Groundnut, Redgram, Sugarcane',
    badge: 'success' as const,
  },
  {
    name: 'Rabi (Winter Season)',
    months: 'November – March',
    crops: 'Paddy (Rabi), Maize, Bengal Gram, Blackgram, Groundnut, Tobacco',
    badge: 'info' as const,
  },
  {
    name: 'Zaid (Summer Season)',
    months: 'March – June',
    crops: 'Greengram, Sesame, Watermelon, Fodder Crops, Vegetables',
    badge: 'warning' as const,
  },
]

export default function CropCalendarPage() {
  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Andhra Pradesh Crop Calendar
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Plan sowing, fertilization, and harvesting across Kharif, Rabi, and Zaid seasons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEASONS.map((s) => (
            <div key={s.name} className="card-ae space-y-3">
              <div className="flex items-center justify-between">
                <CalendarDays size={20} className="text-brand-500" />
                <Badge variant={s.badge}>{s.months}</Badge>
              </div>
              <h2 className="font-bold text-lg text-[var(--text-primary)]">{s.name}</h2>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                <strong>Major AP Crops:</strong> {s.crops}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
