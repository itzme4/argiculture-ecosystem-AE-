'use client'

import { useState, type FormEvent } from 'react'
import { Users, ThumbsUp, Plus, AlertTriangle, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { POSTS, type Post } from '@/lib/static-data'
import { useAuthStore } from '@/stores/authStore'
import { getTimeAgo } from '@/lib/utils'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

const CATEGORIES = ['Crop Tips', 'Weather', 'Market', 'Schemes', 'General'] as const

export default function CommunityPage() {
  const user = useAuthStore((s) => s.user)
  const [posts, setPosts] = useState<Post[]>(POSTS)
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const loading = false
  const [category, setCategory] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [postCategory, setPostCategory] = useState<(typeof CATEGORIES)[number]>('General')
  const posting = false

  const handleCreate = (e: FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 3 || content.trim().length < 5) return toast.error('Add a title (3+ chars) and details (5+ chars)')
    setPosts((prev) => [{ id: `mine-${Date.now()}`, author_name: user?.fullName ?? 'Farmer', district: user?.district ?? 'Guntur', category: postCategory, title: title.trim(), content: content.trim(), likes: 0, created_at: new Date().toISOString() }, ...prev])
    setTitle(''); setContent(''); setModalOpen(false)
    toast.success('Post shared (demo - not saved after refresh)')
  }

  const toggleLike = (id: string) => {
    const isLiked = liked.has(id)
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, likes: p.likes + (isLiked ? -1 : 1) } : p)))
    setLiked((prev) => { const n = new Set(prev); if (isLiked) n.delete(id); else n.add(id); return n })
  }

  const remove = (id: string) => setPosts((prev) => prev.filter((p) => p.id !== id))

  const filtered = category === 'All' ? posts : posts.filter((p) => p.category === category)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Farmer Community</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Share experiences and questions with farmers across Andhra Pradesh.</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-accent text-sm self-start"><Plus size={16} />Create Post</button>
      </div>

      <div className="p-3 rounded-xl border border-red-700/30 bg-red-700/5 flex items-center gap-2.5 text-xs text-red-800 dark:text-red-200">
        <AlertTriangle size={15} className="shrink-0" />
        <span>Posts are farmer experiences, not expert advice. Verify pesticide or fertiliser doses with your Agriculture Officer.</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`chip ${category === c ? 'chip-selected' : ''}`}>{c}</button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4"><div className="skeleton h-32" /><div className="skeleton h-32" /></div>
      ) : filtered.length === 0 ? (
        <div className="card-ae text-center text-sm text-[var(--text-muted)] py-10">No posts yet. Be the first to share a tip or question.</div>
      ) : (
        <Stagger className="space-y-4">
          {filtered.map((post) => (
            <StaggerItem key={post.id}>
              <div className="card-ae space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <Users size={14} className="text-brand-600" />
                    <span className="font-semibold text-[var(--text-primary)]">{post.author_name || 'Farmer'}</span>
                    {post.district && <span>&bull; {post.district}</span>}
                    <span>&bull; {getTimeAgo(post.created_at)}</span>
                  </div>
                  <div className="flex gap-2">
                    
                    {post.category && <Badge variant="success">{post.category}</Badge>}
                  </div>
                </div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">{post.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] whitespace-pre-wrap">{post.content}</p>
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => toggleLike(post.id)} aria-pressed={liked.has(post.id)} className={`inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${liked.has(post.id) ? 'text-gold-600 dark:text-gold-400' : 'text-brand-700 dark:text-brand-300'}`}>
                    <ThumbsUp size={14} className={liked.has(post.id) ? 'fill-current' : ''} />Helpful ({post.likes})
                  </button>
                  {post.id.startsWith('mine-') && (
                    <button onClick={() => remove(post.id)} className="inline-flex items-center gap-1 text-xs text-red-700 dark:text-red-300 hover:underline"><Trash2 size={13} />Delete</button>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Community Post">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="label-ae">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => <button type="button" key={c} onClick={() => setPostCategory(c)} className={`chip ${postCategory === c ? 'chip-selected' : ''}`}>{c}</button>)}
            </div>
          </div>
          <div>
            <label className="label-ae">Title</label>
            <input className="input-ae" placeholder="Share a tip or question..." maxLength={150} value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div>
            <label className="label-ae">Details</label>
            <textarea rows={4} maxLength={4000} className="input-ae" placeholder="Write your experience..." value={content} onChange={(e) => setContent(e.target.value)} required />
          </div>
          <button type="submit" disabled={posting} className="btn-primary w-full">{posting ? 'Publishing...' : 'Publish Post'}</button>
        </form>
      </Modal>
    </div>
  )
}
