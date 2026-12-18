'use client'

import Link from 'next/link'
import { Plus } from 'lucide-react'
import { useFarms } from '@/hooks/useFarms'
import FarmEmptyState from '@/components/farms/FarmEmptyState'
import FarmCard from '@/components/farms/FarmCard'
import { SkeletonCard } from '@/components/ui/Skeleton'

export default function FarmsPage() {
  const { farms, loading } = useFarms()

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">My Farms</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Manage your farmland, digital boundaries, and 2D aerial crop view.
            </p>
          </div>
          <Link href="/farms/add" className="btn-primary text-sm self-start">
            <Plus size={16} />
            Add Farm
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : farms.length === 0 ? (
          <FarmEmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farms.map((farm) => (
              <FarmCard key={farm.id} farm={farm} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
