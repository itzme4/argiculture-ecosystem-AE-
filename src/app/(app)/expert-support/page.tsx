'use client'

import Link from 'next/link'
import { UserCheck, Bot, ExternalLink } from 'lucide-react'

const EXPERTS = [
  {
    role: 'Agronomist (Paddy, Cotton & Pulses)',
    desc: 'Crop rotation, nutrient management, and seasonal sowing schedules.',
  },
  {
    role: 'Plant Pathology & Pest Specialist',
    desc: 'Verified pest and disease identification with Integrated Pest Management (IPM).',
  },
  {
    role: 'Soil & Irrigation Scientist',
    desc: 'Soil Health Card interpretation, salinity management, and drip design.',
  },
]

export default function ExpertSupportPage() {
  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Agriculture Expert Support
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Connect with Krishi Vigyan Kendras (KVKs), ANGRAU resources, and certified experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERTS.map((exp) => (
            <div key={exp.role} className="card-ae space-y-3">
              <UserCheck size={22} className="text-brand-500" />
              <h2 className="font-bold text-[var(--text-primary)]">{exp.role}</h2>
              <p className="text-xs text-[var(--text-muted)]">{exp.desc}</p>
            </div>
          ))}
        </div>

        <div className="card-ae flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-[var(--text-primary)]">
              Official KVK &amp; University Directory
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Locate your district Krishi Vigyan Kendra (KVK) via ICAR or start with our AI Assistant.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://kvk.icar.gov.in"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-2 px-4"
            >
              ICAR KVK Portal
              <ExternalLink size={14} />
            </a>
            <Link href="/ai-assistant" className="btn-primary text-xs py-2 px-4">
              <Bot size={14} />
              Ask AI Assistant
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
