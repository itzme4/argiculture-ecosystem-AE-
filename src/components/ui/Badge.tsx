import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'demo'
  size?: 'sm' | 'md'
  children: ReactNode
  className?: string
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-white/60 text-brand-900 border border-brand-700/20 dark:bg-white/10 dark:text-brand-100',
  success: 'bg-brand-500/15 text-brand-800 border border-brand-600/30 dark:text-brand-200',
  warning: 'bg-gold-400/20 text-gold-800 border border-gold-500/40 dark:text-gold-200',
  danger: 'bg-red-700/15 text-red-800 border border-red-700/40 dark:text-red-200',
  info: 'bg-brand-900/10 text-brand-900 border border-brand-900/20 dark:bg-white/10 dark:text-brand-100',
  demo: 'bg-gold-500/15 text-gold-700 dark:text-gold-300 border border-gold-500/40 font-bold tracking-wide',
}

export default function Badge({ variant = 'default', size = 'sm', children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full font-medium', size === 'sm' ? 'text-xs px-2.5 py-0.5' : 'text-sm px-3 py-1', variantStyles[variant], className)}>
      {children}
    </span>
  )
}
