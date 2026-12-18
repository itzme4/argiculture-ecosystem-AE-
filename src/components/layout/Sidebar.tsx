'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutDashboard, Trees, Bot, Sprout, Shield, CloudSun, TrendingUp, FileText, Briefcase, Wrench, Layers,
  Droplets, BookOpen, CalendarDays, Users, UserCheck, Bell, User, Settings, Home, X,
} from 'lucide-react'
import AELogo from '@/components/ui/AELogo'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { useAuthStore } from '@/stores/authStore'
import { useTranslation } from '@/hooks/useTranslation'
import { getInitials } from '@/lib/utils'

const NAV_ITEMS = [
  { icon: LayoutDashboard, key: 'nav.dashboard', href: '/dashboard' },
  { icon: Trees, key: 'nav.farms', href: '/farms' },
  { icon: Bot, key: 'nav.ai_assistant', href: '/ai-assistant' },
  { icon: Sprout, key: 'nav.crop_advisor', href: '/crop-advisor' },
  { icon: Shield, key: 'nav.crop_protection', href: '/crop-protection' },
  { icon: CloudSun, key: 'nav.weather', href: '/weather' },
  { icon: TrendingUp, key: 'nav.market', href: '/market' },
  { icon: FileText, key: 'nav.schemes', href: '/schemes' },
  { icon: Briefcase, key: 'nav.jobs', href: '/jobs' },
  { icon: Wrench, key: 'nav.equipment', href: '/equipment' },
  { icon: Layers, key: 'nav.soil_health', href: '/soil-health' },
  { icon: Droplets, key: 'nav.water', href: '/water-management' },
  { icon: BookOpen, key: 'nav.records', href: '/farm-records' },
  { icon: CalendarDays, key: 'nav.calendar', href: '/calendar' },
  { icon: Users, key: 'nav.community', href: '/community' },
  { icon: UserCheck, key: 'nav.expert', href: '/expert-support' },
  { icon: Bell, key: 'nav.notifications', href: '/notifications' },
  { icon: User, key: 'nav.profile', href: '/profile' },
  { icon: Settings, key: 'nav.settings', href: '/settings' },
]

export default function Sidebar({ mobileOpen = false, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname()
  const user = useAuthStore((s) => s.user)
  const unread = useAuthStore((s) => s.unread)
  const { t } = useTranslation()

  // The admin console lives at a secret URL and is intentionally not linked anywhere in the app.
  const items = NAV_ITEMS

  const content = (
    <aside className="w-64 h-full flex flex-col glass !rounded-none border-y-0 border-l-0 text-[var(--text-primary)]">
      <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5" onClick={onClose}>
          <AELogo size={36} variant="icon" />
          <div>
            <span className="font-display font-bold text-sm block leading-none">Agriculture</span>
            <span className="text-[11px] font-semibold text-gold-600 dark:text-gold-400">Ecosystem</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1.5" aria-label="Close sidebar"><X size={20} /></button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5" aria-label="Main navigation">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:translate-x-0.5 ${
                isActive ? 'text-brand-800 dark:text-brand-100' : 'text-[var(--text-secondary)] hover:bg-brand-500/10'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl border border-gold-500/50 bg-linear-to-r from-brand-500/20 to-gold-400/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon size={17} className={`relative ${isActive ? 'text-gold-600 dark:text-gold-400' : 'text-brand-600 dark:text-brand-400'}`} />
              <span className="relative flex-1">{t(item.key)}</span>
              {item.href === '/notifications' && unread > 0 && (
                <span className="relative min-w-5 h-5 px-1.5 rounded-full bg-red-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {unread > 9 ? '9+' : unread}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-[var(--border-color)] space-y-2">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-brand-500 to-brand-700 ring-2 ring-gold-400/70 text-white font-bold text-xs flex items-center justify-center shrink-0">
            {getInitials(user?.fullName || 'Farmer')}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold truncate">{user?.fullName || 'Farmer'}</div>
            <div className="text-[11px] text-[var(--text-muted)] capitalize truncate">{user?.role?.replace('_', ' ') || 'farmer'}</div>
          </div>
          <ThemeToggle />
        </div>
        <Link
          href="/"
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-brand-700 dark:text-brand-200 hover:bg-brand-500/10 transition-colors"
        >
          <Home size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    </aside>
  )

  return (
    <>
      <div className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64">{content}</div>
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="relative z-10 h-full" initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
              {content}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
