'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { useFarms } from '@/hooks/useFarms'
import { AP_DISTRICT_NAMES as AP_DISTRICTS, SOIL_TYPES, WATER_SOURCES, LAND_UNITS, OWNERSHIP_TYPES } from '@/lib/ap-data'
import { useAuthStore } from '@/stores/authStore'
import { findDistrict } from '@/lib/ap-data'


const farmSchema = z.object({
  name: z.string().min(2, 'Farm name is required'),
  district: z.string().min(1, 'District is required'),
  mandal: z.string().optional(),
  village: z.string().optional(),
  landSize: z.string().optional().refine((v) => !v || (Number(v) > 0 && Number(v) < 100000), 'Enter a valid land size'),
})

type FarmFormValues = z.infer<typeof farmSchema>

export default function AddFarmPage() {
  const [landUnit, setLandUnit] = useState('Acres')
  const [ownership, setOwnership] = useState('Own')
  const [soilType, setSoilType] = useState('Red Soil')
  const [waterSource, setWaterSource] = useState('Borewell')
  const [saving, setSaving] = useState(false)
  const { addFarm } = useFarms()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FarmFormValues>({
    resolver: zodResolver(farmSchema),
    defaultValues: { district: findDistrict(useAuthStore.getState().user?.district)?.name ?? 'Guntur' },
  })

  const onSubmit = async (values: FarmFormValues) => {
    setSaving(true)
    try {
      await addFarm({
        name: values.name.trim(),
        district: values.district,
        mandal: values.mandal?.trim() || null,
        village: values.village?.trim() || null,
        landSize: values.landSize ? Number(values.landSize) : null,
        landUnit,
        ownershipType: ownership,
        soilType,
        waterSource,
      })
      toast.success('Farm added successfully!')
      router.push('/farms/map')
    } catch {
      toast.error('Could not save farm. Make sure you are signed in.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/farms" className="btn-secondary text-xs py-2 px-3">
            <ArrowLeft size={14} />
            Back
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">Add Your Farm</h1>
            <p className="text-xs text-[var(--text-muted)]">
              Enter your actual land details to generate your digital map and 2D aerial view.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="card-ae space-y-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">1. Farm Identity</h2>
            <div>
              <label className="label-ae">Farm Name *</label>
              <input
                className="input-ae"
                placeholder="e.g. Krishna Delta Paddy Plot"
                {...register('name')}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="label-ae">District</label>
                <select className="input-ae" {...register('district')}>
                  {AP_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-ae">Mandal</label>
                <input className="input-ae" placeholder="Tenali" {...register('mandal')} />
              </div>
              <div>
                <label className="label-ae">Village</label>
                <input className="input-ae" placeholder="Repalle" {...register('village')} />
              </div>
            </div>
          </div>

          <div className="card-ae space-y-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">2. Land Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-ae">Land Size</label>
                <input
                  type="number"
                  step="0.1"
                  className="input-ae"
                  placeholder="e.g. 2.5"
                  {...register('landSize')}
                />
              </div>
              <div>
                <label className="label-ae">Unit</label>
                <div className="flex flex-wrap gap-2">
                  {LAND_UNITS.map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setLandUnit(u)}
                      className={`chip ${landUnit === u ? 'chip-selected' : ''}`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="label-ae">Ownership Type</label>
              <div className="flex flex-wrap gap-2">
                {OWNERSHIP_TYPES.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setOwnership(o)}
                    className={`chip ${ownership === o ? 'chip-selected' : ''}`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card-ae space-y-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">3. Soil &amp; Water</h2>
            <div>
              <label className="label-ae">Soil Type</label>
              <div className="flex flex-wrap gap-2">
                {SOIL_TYPES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSoilType(s)}
                    className={`chip ${soilType === s ? 'chip-selected' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label-ae">Water Source</label>
              <div className="flex flex-wrap gap-2">
                {WATER_SOURCES.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWaterSource(w)}
                    className={`chip ${waterSource === w ? 'chip-selected' : ''}`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full py-3.5 text-base">
            <Check size={18} />
            {saving ? 'Saving Farm...' : 'Save Farm & Continue to Map'}
          </button>
        </form>
      </div>
    </>
  )
}
