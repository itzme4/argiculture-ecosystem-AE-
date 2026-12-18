'use client'

import Link from 'next/link'

interface EmptyStateProps {
  illustration?: 'farm' | 'chat' | 'notification' | 'search' | 'crops'
  title: string
  description?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
}

export default function EmptyState({
  illustration = 'farm',
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4">
      <div className="mb-4">
        {illustration === 'farm' && (
          <svg width="140" height="90" viewBox="0 0 140 90" fill="none" aria-hidden="true">
            <rect width="140" height="90" rx="14" fill="rgba(47, 154, 80,0.08)" />
            <circle cx="110" cy="24" r="10" fill="#efb62e" opacity="0.8" />
            <path d="M10 68 Q70 50 130 68 L130 82 L10 82 Z" fill="#2f9a50" opacity="0.35" />
            <path d="M10 74 Q70 62 130 74 L130 82 L10 82 Z" fill="#1f7d40" opacity="0.55" />
            <rect x="34" y="42" width="24" height="18" rx="2" fill="#0f2d0f" opacity="0.7" />
            <path d="M30 44 L46 31 L62 44 Z" fill="#2f9a50" />
          </svg>
        )}
        {illustration === 'notification' && (
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <circle cx="40" cy="40" r="36" fill="rgba(47, 154, 80,0.1)" />
            <path d="M40 20 C32 20 28 26 28 34 L28 45 L24 50 L56 50 L52 45 L52 34 C52 26 48 20 40 20 Z" stroke="#2f9a50" strokeWidth="2.5" fill="none" />
            <circle cx="40" cy="55" r="3" fill="#2f9a50" />
          </svg>
        )}
        {illustration !== 'farm' && illustration !== 'notification' && (
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <circle cx="40" cy="40" r="36" fill="rgba(47, 154, 80,0.1)" />
            <path d="M40 22 C33 29 31 39 40 52 C49 39 47 29 40 22 Z" fill="#2f9a50" opacity="0.8" />
          </svg>
        )}
      </div>

      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-[var(--text-muted)] max-w-md mb-6">{description}</p>
      )}
      {action && (
        action.href ? (
          <Link href={action.href} className="btn-primary text-sm">
            {action.label}
          </Link>
        ) : (
          <button onClick={action.onClick} className="btn-primary text-sm">
            {action.label}
          </button>
        )
      )}
    </div>
  )
}
