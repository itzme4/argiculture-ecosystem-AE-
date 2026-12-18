'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { CheckCircle2, Send, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { ACCESS_FIELDS, type AccessField } from '@/lib/access-form'

type Values = Record<string, string | string[]>

const empty = (): Values =>
  Object.fromEntries(ACCESS_FIELDS.map((f) => [f.id, f.type === 'checkbox' ? [] : f.type === 'consent' ? '' : '']))

function isFilled(f: AccessField, v: string | string[] | undefined) {
  if (Array.isArray(v)) return v.length > 0
  return Boolean(v && String(v).trim())
}

function validate(f: AccessField, v: string | string[] | undefined): string | null {
  if (f.required && !isFilled(f, v)) return 'This is a required question'
  const str = typeof v === 'string' ? v.trim() : ''
  if (!str) return null
  if (f.type === 'tel' && !/^(\+91[\s-]?)?[6-9]\d{9}$/.test(str.replace(/\s/g, ''))) return 'Enter a valid 10-digit mobile number'
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) return 'Enter a valid email address'
  if (f.type === 'number' && (isNaN(Number(str)) || Number(str) < 0)) return 'Enter a number, 0 or more'
  return null
}

function Question({ f, value, error, onChange }: { f: AccessField; value: string | string[]; error?: string; onChange: (v: string | string[]) => void }) {
  const base = 'input-ae'
  return (
    <fieldset id={`q-${f.id}`} className={`card-ae space-y-3 ${error ? '!border-red-500/70' : ''}`}>
      <legend className="sr-only">{f.label}</legend>
      {f.type !== 'consent' && (
        <label htmlFor={f.id} className="block text-base font-semibold text-[var(--text-primary)]">
          {f.label} {f.required && <span className="text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      {f.hint && <p className="text-xs text-[var(--text-muted)] -mt-1">{f.hint}</p>}

      {(f.type === 'text' || f.type === 'tel' || f.type === 'email' || f.type === 'number') && (
        <input
          id={f.id}
          type={f.type}
          inputMode={f.type === 'tel' ? 'numeric' : undefined}
          min={f.type === 'number' ? 0 : undefined}
          step={f.type === 'number' ? 'any' : undefined}
          maxLength={f.type === 'number' ? undefined : 120}
          className={base}
          placeholder={f.placeholder ?? 'Your answer'}
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          aria-required={f.required}
          aria-invalid={Boolean(error)}
        />
      )}
      {f.type === 'paragraph' && (
        <textarea id={f.id} rows={4} maxLength={1000} className={base} placeholder="Your answer" value={value as string} onChange={(e) => onChange(e.target.value)} />
      )}
      {f.type === 'dropdown' && (
        <select id={f.id} className={base} value={value as string} onChange={(e) => onChange(e.target.value)} aria-required={f.required} aria-invalid={Boolean(error)}>
          <option value="">Choose</option>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      )}
      {f.type === 'radio' && (
        <div className="grid sm:grid-cols-2 gap-2" role="radiogroup" aria-required={f.required}>
          {f.options?.map((o) => (
            <label key={o} className="flex items-center gap-2.5 text-sm p-2.5 rounded-xl glass cursor-pointer">
              <input type="radio" name={f.id} checked={value === o} onChange={() => onChange(o)} className="accent-[var(--ae-gold)] w-4 h-4" />
              {o}
            </label>
          ))}
        </div>
      )}
      {f.type === 'checkbox' && (
        <div className="grid sm:grid-cols-2 gap-2">
          {f.options?.map((o) => {
            const arr = value as string[]
            const on = arr.includes(o)
            return (
              <label key={o} className="flex items-center gap-2.5 text-sm p-2.5 rounded-xl glass cursor-pointer">
                <input type="checkbox" checked={on} onChange={() => onChange(on ? arr.filter((x) => x !== o) : [...arr, o])} className="accent-[var(--ae-gold)] w-4 h-4" />
                {o}
              </label>
            )
          })}
        </div>
      )}
      {f.type === 'consent' && (
        <label className="flex items-start gap-3 text-sm cursor-pointer">
          <input type="checkbox" checked={value === 'yes'} onChange={(e) => onChange(e.target.checked ? 'yes' : '')} className="accent-[var(--ae-gold)] w-4 h-4 mt-0.5" />
          <span className="text-[var(--text-primary)]">{f.label} <span className="text-red-500" aria-hidden="true">*</span></span>
        </label>
      )}
      {error && <p className="text-xs font-medium text-red-500" role="alert">{error}</p>}
    </fieldset>
  )
}

export default function GetAccessPage() {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const set = (id: string, v: string | string[]) => {
    setValues((p) => ({ ...p, [id]: v }))
    setErrors((p) => {
      if (!p[id]) return p
      const n = { ...p }
      delete n[id]
      return n
    })
  }

  // Demo build: nothing is sent or stored. The real intake is the Google Form (see src/lib/access-form.ts).
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found: Record<string, string> = {}
    for (const f of ACCESS_FIELDS) {
      const err = validate(f, values[f.id])
      if (err) found[f.id] = err
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`q-${first}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setDone(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const reset = () => {
    setValues(empty())
    setErrors({})
    setDone(false)
  }

  const requiredCount = ACCESS_FIELDS.filter((f) => f.required).length

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] mb-4">
            <ArrowLeft size={14} /> Back to home
          </Link>

          {done ? (
            <div className="card-ae text-center py-12 space-y-4">
              <CheckCircle2 size={48} className="mx-auto text-brand-500" />
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Thank you, {String(values.name).split(' ')[0] || 'friend'}!</h1>
              <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
                Your access request is recorded. We will contact you on {String(values.phone)} when your access is ready.
                <br />
                <span className="text-xs">(Demo: nothing is sent or stored in this build.)</span>
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <Link href="/dashboard" className="btn-primary text-sm">Open Demo</Link>
                <button onClick={reset} className="btn-secondary text-sm">Submit another response</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div className="card-ae !border-t-4 !border-t-[var(--ae-gold)] space-y-2">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Get Access</h1>
                <p className="text-sm text-[var(--text-muted)]">
                  Agriculture Ecosystem, Andhra Pradesh. Tell us about you and your farm and we will set up your access.
                  యాక్సెస్ కోసం మీ వివరాలు నింపండి.
                </p>
                <p className="text-xs text-red-500">* Required question ({requiredCount} required)</p>
              </div>

              {ACCESS_FIELDS.map((f) => (
                <Question key={f.id} f={f} value={values[f.id]} error={errors[f.id]} onChange={(v) => set(f.id, v)} />
              ))}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button type="submit" className="btn-primary"><Send size={16} /> Submit</button>
                <button type="button" onClick={reset} className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]">Clear form</button>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
