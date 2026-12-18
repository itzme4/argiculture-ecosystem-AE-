'use client'

import { ExternalLink, Eye } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import type { GovernmentScheme } from '@/types'

interface SchemeCardProps {
  scheme: GovernmentScheme
  onViewDetails: (scheme: GovernmentScheme) => void
}

export default function SchemeCard({ scheme, onViewDetails }: SchemeCardProps) {
  return (
    <div className="card-ae flex flex-col justify-between hover:border-brand-500/60 transition-all">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant={scheme.level === 'central' ? 'info' : 'warning'}>
            {scheme.level === 'central' ? 'Central Govt' : 'Andhra Pradesh'}
          </Badge>
          <Badge variant="default">{scheme.category}</Badge>
        </div>

        <h3 className="text-base font-bold text-[var(--text-primary)]">{scheme.name}</h3>
        {scheme.nameTe && (
          <p className="text-xs text-brand-600 dark:text-brand-400 mt-0.5">{scheme.nameTe}</p>
        )}

        <div className="mt-3 p-3 rounded-ae-sm bg-gold-500/10 border border-gold-500/30 text-xs font-semibold text-gold-700 dark:text-gold-300">
          {scheme.benefits}
        </div>

        <p className="mt-3 text-xs text-[var(--text-muted)] line-clamp-2">{scheme.eligibility}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-[var(--border-color)] space-y-3">
        <div className="text-[11px] text-[var(--text-muted)]">
          Confirm current terms on the official portal
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(scheme)}
            className="btn-primary text-xs py-2 px-3 flex-1"
          >
            <Eye size={14} />
            Details
          </button>
          {scheme.officialLink && (
            <a
              href={scheme.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-2 px-3"
              title="Open Official Portal"
            >
              <ExternalLink size={14} />
              Portal
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
