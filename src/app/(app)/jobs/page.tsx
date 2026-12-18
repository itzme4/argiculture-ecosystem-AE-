'use client'

import { useState, type FormEvent } from 'react'
import { Briefcase, MapPin, Plus, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { AP_DISTRICT_NAMES } from '@/lib/ap-data'
import { getTimeAgo } from '@/lib/utils'
import { JOBS, type Job } from '@/lib/static-data'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

const PHONE_RE = /^[6-9][0-9]{9}$/

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(JOBS)
  const [district, setDistrict] = useState('All')
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState<Set<string>>(new Set())
  const [form, setForm] = useState({ title: '', description: '', wage: '', district: 'Guntur', mandal: '', phone: '' })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!PHONE_RE.test(form.phone)) return toast.error('Enter a valid 10-digit mobile number')
    const job: Job = {
      id: `j-${Date.now()}`, title: form.title.trim(), description: form.description.trim(), wage_per_day: form.wage ? Number(form.wage) : null,
      district: form.district, mandal: form.mandal.trim(), phone: form.phone, created_at: new Date().toISOString(),
    }
    setJobs((p) => [job, ...p])
    toast.success('Job posted (demo - not saved after refresh)')
    setOpen(false)
    setForm((f) => ({ ...f, title: '', description: '', wage: '', mandal: '' }))
  }

  const list = district === 'All' ? jobs : jobs.filter((j) => j.district === district)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Agricultural Jobs</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Find or offer daily farm work in your area.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-accent text-sm self-start"><Plus size={16} />Post a Job</button>
      </div>

      <select className="input-ae max-w-xs" value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Filter by district">
        <option value="All">All districts</option>
        {AP_DISTRICT_NAMES.map((d) => <option key={d}>{d}</option>)}
      </select>

      {list.length === 0 ? (
        <div className="card-ae text-center py-10 text-sm text-[var(--text-muted)]">No job listings in this district yet.</div>
      ) : (
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((job) => (
            <StaggerItem key={job.id}>
              <div className="card-ae card-lift h-full space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-bold text-[var(--text-primary)] flex items-center gap-2"><Briefcase size={16} className="text-gold-600" />{job.title}</h2>
                  {job.wage_per_day != null && <Badge variant="warning">₹{job.wage_per_day}/day</Badge>}
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{job.description}</p>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]"><MapPin size={12} />{[job.mandal, job.district].filter(Boolean).join(', ')} &bull; {getTimeAgo(job.created_at)}</div>
                <div className="pt-1">
                  {shown.has(job.id) ? (
                    <a href={`tel:+91${job.phone}`} className="btn-primary text-xs !py-2 !px-4"><Phone size={13} />{job.phone}</a>
                  ) : (
                    <button onClick={() => setShown((s) => new Set(s).add(job.id))} className="btn-secondary text-xs !py-2 !px-4"><Phone size={13} />Show contact</button>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Post a Job">
        <form onSubmit={submit} className="space-y-3">
          <input className="input-ae" placeholder="Job title (e.g. Paddy harvesting workers)" maxLength={150} required minLength={3} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className="input-ae" rows={3} placeholder="Work details, number of workers, timings" maxLength={3000} required minLength={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" min={0} max={99999} className="input-ae" placeholder="Wage ₹/day" value={form.wage} onChange={(e) => setForm({ ...form, wage: e.target.value })} />
            <input className="input-ae" placeholder="Mobile (10 digits)" inputMode="numeric" maxLength={10} required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} />
            <select className="input-ae" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>{AP_DISTRICT_NAMES.map((d) => <option key={d}>{d}</option>)}</select>
            <input className="input-ae" placeholder="Mandal / village" value={form.mandal} onChange={(e) => setForm({ ...form, mandal: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary w-full">Publish Job</button>
        </form>
      </Modal>
    </div>
  )
}
