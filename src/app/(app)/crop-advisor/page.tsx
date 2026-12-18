'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sprout, Bot, AlertTriangle } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { AP_DISTRICT_NAMES, findDistrict } from '@/lib/ap-data'

const RECOMMENDATIONS = [
  {
    crop: 'Paddy (Rice - BPT 5204 / MTU 1010)',
    season: 'Kharif',
    soil: 'Clay / Loamy',
    water: 'High',
    districts: ['Krishna', 'Guntur', 'East Godavari', 'West Godavari'],
  },
  {
    crop: 'Guntur Chilli (Teja / 334)',
    season: 'Kharif',
    soil: 'Black Cotton / Red Soil',
    water: 'Medium',
    districts: ['Guntur', 'Palnadu', 'Prakasam', 'Markapuram', 'Kurnool'],
  },
  {
    crop: 'Cotton (Bt Hybrids)',
    season: 'Kharif',
    soil: 'Black Cotton',
    water: 'Medium',
    districts: ['Guntur', 'Kurnool', 'Prakasam', 'Anantapur'],
  },
  {
    crop: 'Groundnut (K6 / Narayani)',
    season: 'Rabi',
    soil: 'Red Soil / Sandy',
    water: 'Low',
    districts: ['Anantapur', 'Sri Sathya Sai', 'Kurnool', 'Nandyal', 'Chittoor', 'YSR Kadapa'],
  },
  {
    crop: 'Maize & Pulses (Blackgram / Greengram)',
    season: 'Rabi',
    soil: 'Loamy / Black Cotton',
    water: 'Low',
    districts: ['Krishna', 'Guntur', 'West Godavari', 'Srikakulam'],
  },
]

export default function CropAdvisorPage() {
  const [district, setDistrict] = useState('Guntur')
  const [season, setSeason] = useState('Kharif')
  const [water, setWater] = useState('Medium')

  // v1 used `water match OR district match` and silently showed every crop when nothing matched.
  const canonical = findDistrict(district)?.name ?? district
  const filtered = RECOMMENDATIONS.filter(
    (r) =>
      (season === 'All' || r.season === season) &&
      (water === 'All' || r.water === water) &&
      r.districts.includes(canonical)
  )

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Crop Advisor
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Regional crop suitability guidance for Andhra Pradesh agro-climatic zones.
          </p>
        </div>

        <div className="p-3.5 rounded-ae-sm border border-gold-500/40 bg-gold-500/10 flex items-center gap-3 text-xs text-gold-700 dark:text-gold-300">
          <AlertTriangle size={16} className="shrink-0" />
          <span>
            Crop recommendations are general regional guidelines. Consult your Mandal Agriculture
            Officer or nearest Krishi Vigyan Kendra (KVK) before sowing.
          </span>
        </div>

        <div className="card-ae grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label-ae">District</label>
            <select className="input-ae" value={district} onChange={(e) => setDistrict(e.target.value)}>
              {AP_DISTRICT_NAMES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-ae">Season</label>
            <select className="input-ae" value={season} onChange={(e) => setSeason(e.target.value)}>
              {['All', 'Kharif', 'Rabi'].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-ae">Water Availability</label>
            <select className="input-ae" value={water} onChange={(e) => setWater(e.target.value)}>
              {['All', 'Low', 'Medium', 'High'].map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length === 0 && (
            <div className="card-ae md:col-span-2 lg:col-span-3 text-sm text-[var(--text-muted)] text-center">No listed crops match these filters. Try season or water = All, or ask the AI Assistant for your district.</div>
          )}
          {filtered.map((rec) => (
            <div key={rec.crop} className="card-ae card-lift flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-ae-sm bg-brand-500/15 text-brand-500 flex items-center justify-center">
                    <Sprout size={20} />
                  </div>
                  <Badge variant="success">{rec.season}</Badge>
                </div>
                <h3 className="font-bold text-[var(--text-primary)]">{rec.crop}</h3>
                <p className="text-xs text-[var(--text-muted)] mt-2">
                  <strong>Preferred Soil:</strong> {rec.soil}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  <strong>Water Need:</strong> {rec.water}
                </p>
              </div>
              <Link href="/ai-assistant" className="btn-secondary text-xs py-2 mt-5 w-full">
                <Bot size={14} />
                Ask AI About This Crop
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
