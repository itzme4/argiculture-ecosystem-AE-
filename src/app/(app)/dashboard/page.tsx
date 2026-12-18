'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useFarms } from '@/hooks/useFarms'
import { DEMO_CROP_COUNT, NOTIFICATIONS } from '@/lib/static-data'
import { GOVERNMENT_SCHEMES } from '@/lib/schemes-data'
import AnimatedNumber from '@/components/ui/AnimatedNumber'
import { useTranslation } from '@/hooks/useTranslation'
import {
  Trees,
  Sprout,
  Bell,
  FileText,
  Bot,
  MapPin,
  TrendingUp,
  CloudSun,
  Plus,
  ArrowRight,
  Satellite,
} from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { getGreeting } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import EmptyState from '@/components/ui/EmptyState'
import DemoGallery from '@/components/demo/DemoGallery'
import TodayNews from '@/components/dashboard/TodayNews'
import Dashboard3DModel from '@/components/dashboard/Dashboard3DModel'

const QUICK_ACTIONS = [
  { icon: Bot, label: 'AI Assistant', desc: 'Ask in Telugu or English', href: '/ai-assistant' },
  { icon: MapPin, label: 'Farm Map', desc: 'Draw farm boundaries', href: '/farms/map' },
  { icon: Satellite, label: '2D Aerial Farm View', desc: 'Mixed crops from above', href: '/farms/aerial' },
  { icon: TrendingUp, label: 'Mandi Prices', desc: 'Check AP market rates', href: '/market' },
  { icon: FileText, label: 'Govt Schemes', desc: 'Central & AP schemes', href: '/schemes' },
  { icon: CloudSun, label: 'Weather Alerts', desc: '7-day district forecast', href: '/weather' },
]

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const { t } = useTranslation()
  const { farms } = useFarms()
  const cropCount = DEMO_CROP_COUNT
  const notifCount = NOTIFICATIONS.filter((n) => !n.isRead).length
  const loadingData = false

  const stats = [
    { icon: Trees, label: t('dashboard.stats_farms'), value: farms.length, href: '/farms' },
    { icon: Sprout, label: t('dashboard.stats_crops'), value: cropCount, href: '/farms' },
    { icon: Bell, label: t('dashboard.stats_notifications'), value: notifCount, href: '/notifications' },
    { icon: FileText, label: t('dashboard.stats_schemes'), value: GOVERNMENT_SCHEMES.filter((x) => x.status === 'active').length, href: '/schemes' },
  ]

  return (
    <>
      <div className="space-y-8">
        {/* Greeting Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                {getGreeting(user?.fullName || 'Farmer')}
              </h1>
              {user?.isDemo && <Badge variant="demo">DEMO DATA</Badge>}
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {user?.district ? `${user.district}, Andhra Pradesh` : 'Andhra Pradesh'} &bull;{' '}
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>

          <Link href="/farms/add" className="btn-primary text-sm self-start">
            <Plus size={16} />
            Add Farm
          </Link>
        </div>

        {/* Today's News */}
        <TodayNews />

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
              >
                <Link
                  href={stat.href}
                  className="card-ae block card-lift"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {stat.label}
                    </span>
                    <div className="w-8 h-8 rounded-ae-sm bg-brand-500/15 text-brand-500 flex items-center justify-center">
                      <Icon size={16} />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-[var(--text-primary)]">
                    {loadingData ? '...' : <AnimatedNumber value={stat.value} />}
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Farm Overview */}
        <div className="card-ae">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Farm Overview</h2>
            {farms.length > 0 && (
              <Link
                href="/farms"
                className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
              >
                View All <ArrowRight size={13} />
              </Link>
            )}
          </div>

          {!loadingData && farms.length === 0 ? (
            <EmptyState
              illustration="farm"
              title="No Farms Added Yet"
              description="Real accounts never start with fake farm records. Add your own farm details to unlock your digital map and 2D aerial farm view."
              action={{ label: 'Add Your First Farm', href: '/farms/add' }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {farms.slice(0, 2).map((farm) => (
                <div
                  key={farm.id}
                  className="p-4 rounded-ae-sm border border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[var(--text-primary)]">{farm.name}</h3>
                      {farm.isDemo && <Badge variant="demo">DEMO DATA</Badge>}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      {farm.district || 'Andhra Pradesh'} &bull;{' '}
                      {farm.landSize ? `${farm.landSize} ${farm.landUnit || 'Acres'}` : 'Size not set'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href="/farms/map" className="btn-secondary text-xs py-1.5 px-3">
                      Map
                    </Link>
                    <Link href={`/farms/aerial?farmId=${farm.id}`} className="btn-primary text-xs py-1.5 px-3">
                      Aerial View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3D model */}
        <Dashboard3DModel />

        {/* Fields & Machinery Gallery */}
        <DemoGallery />

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)] mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="card-ae card-lift flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-ae-sm bg-brand-500/15 text-brand-500 flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-[var(--text-primary)]">
                      {action.label}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">{action.desc}</div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Featured Schemes */}
        <div className="card-ae">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Featured Government Schemes
            </h2>
            <Link
              href="/schemes"
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              Browse All Schemes <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-ae-sm border border-[var(--border-color)] bg-[var(--bg-secondary)]">
              <Badge variant="warning" className="mb-2">₹6,000 / year</Badge>
              <h3 className="font-bold text-[var(--text-primary)]">
                Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Direct income support in three equal installments of ₹2,000. Andhra Pradesh farmers also receive the state top-up under Annadata Sukhibhava.
              </p>
            </div>
            <div className="p-4 rounded-ae-sm border border-[var(--border-color)] bg-[var(--bg-secondary)]">
              <Badge variant="success" className="mb-2">1.5% – 2% Premium</Badge>
              <h3 className="font-bold text-[var(--text-primary)]">
                Pradhan Mantri Fasal Bima Yojana (PMFBY)
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Low-premium crop insurance protecting farmers against natural calamities, pests, and diseases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
