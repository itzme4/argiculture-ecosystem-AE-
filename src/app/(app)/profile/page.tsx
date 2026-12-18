'use client'

import { useState, type FormEvent } from 'react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/stores/authStore'
import { AP_DISTRICT_NAMES, findDistrict } from '@/lib/ap-data'
import Badge from '@/components/ui/Badge'
import { getInitials } from '@/lib/utils'

export default function ProfilePage() {
  const { user, setUser } = useAuthStore()
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [district, setDistrict] = useState(findDistrict(user?.district)?.name || 'Guntur')
  const [mandal, setMandal] = useState(user?.mandal || '')
  const [saving, setSaving] = useState(false)

  const handleSave = (e: FormEvent) => {
    e.preventDefault()
    if (!user) return
    setSaving(true)
    setUser({ ...user, fullName: fullName.trim(), phone: phone.trim() || null, district, mandal })
    setSaving(false)
    toast.success('Profile updated (demo - not saved after refresh)')
  }

  return (
    <>
      <div className="max-w-2xl space-y-6">
        <div className="card-ae flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-600 text-white font-bold text-xl flex items-center justify-center shrink-0">
            {getInitials(user?.fullName || 'Farmer')}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-[var(--text-primary)]">
                {user?.fullName || 'Farmer'}
              </h1>
              {user?.isDemo && <Badge variant="demo">DEMO DATA</Badge>}
            </div>
            <p className="text-xs text-[var(--text-muted)]">{user?.email}</p>
            <Badge variant="success" className="mt-1.5 capitalize">
              {user?.role?.replace('_', ' ') || 'farmer'}
            </Badge>
          </div>
        </div>

        <form onSubmit={handleSave} className="card-ae space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Edit Personal Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-ae">Full Name</label>
              <input
                className="input-ae"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <label className="label-ae">Phone Number</label>
              <input
                className="input-ae"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-ae">District</label>
              <select className="input-ae" value={district} onChange={(e) => setDistrict(e.target.value)}>
                {AP_DISTRICT_NAMES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label-ae">Mandal</label>
              <input
                className="input-ae"
                value={mandal}
                onChange={(e) => setMandal(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" disabled={saving} className="btn-primary text-sm">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </>
  )
}
