'use client'

import { useState, type FormEvent } from 'react'
import { Wrench, MapPin, Plus, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import ListingImage from '@/components/ui/ListingImage'
import { AP_DISTRICT_NAMES } from '@/lib/ap-data'
import { EQUIPMENT, type Equip } from '@/lib/static-data'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

const CATEGORIES = ['Tractors', 'Harvesters', 'Drones', 'Tillers', 'Sprayers', 'Other'] as const
const PHONE_RE = /^[6-9][0-9]{9}$/

export default function EquipmentPage() {
  const [items, setItems] = useState<Equip[]>(EQUIPMENT)
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState<Set<string>>(new Set())
  const [form, setForm] = useState({ name: '', description: '', category: 'Tractors', rent: '', district: 'Guntur', mandal: '', phone: '' })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!PHONE_RE.test(form.phone)) return toast.error('Enter a valid 10-digit mobile number')
    const item: Equip = {
      id: `e-${Date.now()}`, name: form.name.trim(), description: form.description.trim(), category: form.category,
      rent_per_day: Number(form.rent) || 0, district: form.district, mandal: form.mandal.trim(), phone: form.phone, image: '',
    }
    setItems((p) => [item, ...p])
    toast.success('Equipment listed (demo - not saved after refresh)')
    setOpen(false)
    setForm((f) => ({ ...f, name: '', description: '', rent: '', mandal: '' }))
  }

  const list = cat === 'All' ? items : items.filter((i) => i.category === cat)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Equipment Rental</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Rent tractors, harvesters, drones and more, or list your own.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-accent text-sm self-start"><Plus size={16} />List Equipment</button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${cat === c ? 'bg-brand-600 text-white border-brand-600' : 'border-[var(--border-color)] text-[var(--text-secondary)]'}`}>{c}</button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card-ae text-center py-10 text-sm text-[var(--text-muted)]">No equipment in this category yet.</div>
      ) : (
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((eq) => (
            <StaggerItem key={eq.id}>
              <div className="card-ae card-lift h-full space-y-3">
                <ListingImage src={eq.image} alt={eq.name} fallback={<Wrench size={34} />} />
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-bold text-[var(--text-primary)]">{eq.name}</h2>
                  <Badge variant="warning">₹{eq.rent_per_day.toLocaleString('en-IN')}/day</Badge>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{eq.description}</p>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]"><MapPin size={12} />{[eq.mandal, eq.district].filter(Boolean).join(', ')} &bull; {eq.category}</div>
                {shown.has(eq.id) ? (
                  <a href={`tel:+91${eq.phone}`} className="btn-primary text-xs !py-2 !px-4"><Phone size={13} />{eq.phone}</a>
                ) : (
                  <button onClick={() => setShown((s) => new Set(s).add(eq.id))} className="btn-secondary text-xs !py-2 !px-4"><Phone size={13} />Show contact</button>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)} title="List Equipment">
        <form onSubmit={submit} className="space-y-3">
          <input className="input-ae" placeholder="Equipment name (e.g. Mahindra 575 tractor)" maxLength={150} required minLength={3} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea className="input-ae" rows={3} placeholder="Details, condition, operator included?" maxLength={2000} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input-ae" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
            <input type="number" min={0} className="input-ae" placeholder="Rent ₹/day" required value={form.rent} onChange={(e) => setForm({ ...form, rent: e.target.value })} />
            <select className="input-ae" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>{AP_DISTRICT_NAMES.map((d) => <option key={d}>{d}</option>)}</select>
            <input className="input-ae" placeholder="Mandal / village" value={form.mandal} onChange={(e) => setForm({ ...form, mandal: e.target.value })} />
            <input className="input-ae col-span-2" placeholder="Mobile (10 digits)" inputMode="numeric" maxLength={10} required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} />
          </div>
          <button type="submit" className="btn-primary w-full">Publish Listing</button>
        </form>
      </Modal>
    </div>
  )
}
