'use client'

import Link from 'next/link'
import { Plus } from 'lucide-react'

export default function FarmEmptyState() {
  return (
    <div className="card-ae text-center py-14 px-6">
      <div className="mx-auto mb-6 w-36 h-24">
        <svg viewBox="0 0 160 100" fill="none" className="w-full h-full" aria-hidden="true">
          <rect width="160" height="100" rx="16" fill="rgba(47, 154, 80,0.08)" />
          <circle cx="128" cy="24" r="10" fill="#efb62e" opacity="0.85" />
          <path d="M8 72 Q80 54 152 72 L152 92 L8 92 Z" fill="#2f9a50" opacity="0.35" />
          <path d="M8 80 Q80 68 152 80 L152 92 L8 92 Z" fill="#1f7d40" opacity="0.6" />
          <rect x="34" y="45" width="28" height="22" rx="3" fill="#0f2d0f" opacity="0.8" />
          <path d="M28 47 L48 30 L68 47 Z" fill="#2f9a50" />
          <rect x="44" y="55" width="8" height="12" fill="#efb62e" opacity="0.7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-[var(--text-primary)]">
        Your Farm Journey Starts Here
      </h2>
      <p className="mt-2 text-sm text-[var(--text-muted)] max-w-md mx-auto">
        Add your first farm to create your digital boundary map, generate a 2D aerial
        farm view, and get personalized crop &amp; weather guidance.
      </p>
      <div className="mt-6">
        <Link href="/farms/add" className="btn-primary text-sm">
          <Plus size={16} />
          Add My Farm
        </Link>
      </div>
      <p className="mt-4 text-xs text-[var(--text-muted)]">
        Your farm data is completely private. We never preload fake farms or fabricate boundaries.
      </p>
    </div>
  )
}
