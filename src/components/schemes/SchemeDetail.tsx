'use client'

import { ExternalLink, AlertTriangle } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { SCHEMES_DISCLAIMER } from '@/lib/schemes-data'
import type { GovernmentScheme } from '@/types'

interface SchemeDetailProps {
  scheme: GovernmentScheme | null
  onClose: () => void
}

export default function SchemeDetail({ scheme, onClose }: SchemeDetailProps) {
  if (!scheme) return null

  return (
    <Modal isOpen={Boolean(scheme)} onClose={onClose} title={scheme.name} size="lg">
      <div className="space-y-5 text-sm">
        <div className="flex flex-wrap gap-2">
          <Badge variant={scheme.level === 'central' ? 'info' : 'warning'}>
            {scheme.level === 'central' ? 'Central Government' : 'Andhra Pradesh State'}
          </Badge>
          <Badge variant="success">{scheme.category}</Badge>
          <Badge variant="warning">Check official portal for latest terms</Badge>
        </div>

        <p className="text-[var(--text-secondary)] leading-relaxed">{scheme.description}</p>

        <div className="p-4 rounded-ae-sm bg-gold-500/10 border border-gold-500/30">
          <div className="text-xs font-bold uppercase text-gold-600 dark:text-gold-400 mb-1">
            Key Benefits
          </div>
          <p className="font-semibold text-[var(--text-primary)]">{scheme.benefits}</p>
        </div>

        <div>
          <h4 className="font-bold text-[var(--text-primary)] mb-1">Eligibility</h4>
          <p className="text-[var(--text-muted)]">{scheme.eligibility}</p>
        </div>

        {scheme.documentsRequired && scheme.documentsRequired.length > 0 && (
          <div>
            <h4 className="font-bold text-[var(--text-primary)] mb-1.5">Required Documents</h4>
            <ul className="list-disc list-inside space-y-1 text-[var(--text-muted)]">
              {scheme.documentsRequired.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
        )}

        {scheme.applicationProcess && (
          <div>
            <h4 className="font-bold text-[var(--text-primary)] mb-1">Application Process</h4>
            <p className="text-[var(--text-muted)]">{scheme.applicationProcess}</p>
          </div>
        )}

        {scheme.officialLink && (
          <a
            href={scheme.officialLink}
            target="_blank"
            rel="noreferrer"
            className="btn-primary w-full"
          >
            Apply / Verify at Official Portal
            <ExternalLink size={16} />
          </a>
        )}

        <div className="p-3 rounded-ae-sm bg-gold-500/10 border border-gold-500/30 flex items-start gap-2 text-xs text-gold-700 dark:text-gold-300">
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>{SCHEMES_DISCLAIMER}</span>
        </div>
      </div>
    </Modal>
  )
}
