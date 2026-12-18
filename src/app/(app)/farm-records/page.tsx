'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { EXPENSES } from '@/lib/static-data'
import { useFarms } from '@/hooks/useFarms'
import { formatCurrency } from '@/lib/utils'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

type Category = 'Seeds' | 'Fertilizers' | 'Pesticides' | 'Labor' | 'Irrigation' | 'Equipment' | 'Other'
const CATEGORIES: Category[] = ['Seeds', 'Fertilizers', 'Pesticides', 'Labor', 'Irrigation', 'Equipment', 'Other']

interface ExpenseRow {
  id: string
  expense_date: string
  category: Category
  amount: number
  notes: string | null
  farm_id: string | null
}

export default function FarmRecordsPage() {
  const { farms } = useFarms()
  const [expenses, setExpenses] = useState<ExpenseRow[]>(EXPENSES as ExpenseRow[])
  const loading = false
  const saving = false
  const [category, setCategory] = useState<Category>('Seeds')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [farmId, setFarmId] = useState('')

  const handleAdd = (e: FormEvent) => {
    e.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return toast.error('Enter a valid amount')
    setExpenses((prev) => [{ id: `x-${Date.now()}`, expense_date: date, category, amount: value, notes: notes.trim() || null, farm_id: farmId || null }, ...prev])
    setAmount(''); setNotes('')
    toast.success('Expense recorded (demo - not saved after refresh)')
  }

  const remove = (id: string) => setExpenses((x) => x.filter((r) => r.id !== id))

  const total = useMemo(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses])
  const byCategory = useMemo(() => {
    const m = new Map<string, number>()
    expenses.forEach((e) => m.set(e.category, (m.get(e.category) ?? 0) + e.amount))
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }, [expenses])
  const farmName = (id: string | null) => farms.find((f) => f.id === id)?.name ?? '-'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Farm Expenses &amp; Records</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Seeds, fertilisers, labour and irrigation costs - saved privately to your account.</p>
        </div>
        <div className="card-ae !py-3 !px-5">
          <div className="text-xs text-[var(--text-muted)]">Total recorded</div>
          <div className="text-2xl font-bold text-gold-600 dark:text-gold-400">{formatCurrency(total)}</div>
        </div>
      </div>

      <form onSubmit={handleAdd} className="card-ae grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
        <div>
          <label className="label-ae">Date</label>
          <input type="date" className="input-ae" value={date} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label className="label-ae">Category</label>
          <select className="input-ae" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label-ae">Amount (₹)</label>
          <input type="number" min="1" step="0.01" className="input-ae" placeholder="1500" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        </div>
        <div>
          <label className="label-ae">Farm</label>
          <select className="input-ae" value={farmId} onChange={(e) => setFarmId(e.target.value)}>
            <option value="">General</option>
            {farms.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label-ae">Notes</label>
          <input type="text" maxLength={500} className="input-ae" placeholder="e.g. Urea 2 bags" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <button type="submit" disabled={saving} className="btn-primary !py-3"><Plus size={16} />{saving ? 'Saving...' : 'Add'}</button>
      </form>

      {byCategory.length > 0 && (
        <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {byCategory.slice(0, 4).map(([cat, sum]) => (
            <StaggerItem key={cat}>
              <div className="card-ae !p-4">
                <div className="text-xs text-[var(--text-muted)]">{cat}</div>
                <div className="font-bold text-[var(--text-primary)]">{formatCurrency(sum)}</div>
                <div className="mt-2 h-1.5 rounded-full bg-brand-900/10 overflow-hidden"><div className="h-full rounded-full bg-linear-to-r from-brand-500 to-gold-400" style={{ width: `${Math.round((sum / total) * 100)}%` }} /></div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <div className="card-ae !p-0 overflow-x-auto">
        {loading ? (
          <div className="p-6"><div className="skeleton h-24" /></div>
        ) : expenses.length === 0 ? (
          <div className="p-8 text-center text-sm text-[var(--text-muted)]">No expense records yet. Add your first entry above.</div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[var(--border-color)] text-xs uppercase text-[var(--text-muted)]">
              <tr><th className="px-4 py-3">Date</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Farm</th><th className="px-4 py-3">Notes</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3" /></tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {expenses.map((row) => (
                <tr key={row.id} className="hover:bg-gold-400/5">
                  <td className="px-4 py-3 whitespace-nowrap">{new Date(row.expense_date).toLocaleDateString('en-IN')}</td>
                  <td className="px-4 py-3 font-medium">{row.category}</td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">{farmName(row.farm_id)}</td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">{row.notes || '-'}</td>
                  <td className="px-4 py-3 font-bold text-brand-700 dark:text-brand-300">{formatCurrency(row.amount)}</td>
                  <td className="px-4 py-3"><button onClick={() => remove(row.id)} className="text-red-700 dark:text-red-300 hover:opacity-70" aria-label="Delete entry"><Trash2 size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
