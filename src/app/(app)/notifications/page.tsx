'use client'

import { useState } from 'react'
import { Bell, CheckCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { NOTIFICATIONS } from '@/lib/static-data'
import { useAuthStore } from '@/stores/authStore'
import EmptyState from '@/components/ui/EmptyState'
import Badge from '@/components/ui/Badge'
import { getTimeAgo } from '@/lib/utils'

interface NotifRow {
  id: string
  title: string
  message: string
  type: string
  is_read: boolean
  created_at: string
}

export default function NotificationsPage() {
  const setUnread = useAuthStore((s) => s.setUnread)
  const [items, setItems] = useState<NotifRow[]>(
    NOTIFICATIONS.map((n) => ({ id: n.id, title: n.title, message: n.message, type: n.type, is_read: n.isRead, created_at: n.createdAt }))
  )
  const loading = false

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, is_read: true })))
    setUnread(0)
    toast.success('All notifications marked as read')
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Notifications
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Weather alerts, scheme updates, and farm reminders.
            </p>
          </div>
          {items.length > 0 && (
            <button onClick={markAllRead} className="btn-secondary text-xs py-2 px-3">
              <CheckCheck size={14} />
              Mark All Read
            </button>
          )}
        </div>

        {!loading && items.length === 0 ? (
          <div className="card-ae">
            <EmptyState
              illustration="notification"
              title="No Notifications Yet"
              description="Weather alerts, government scheme deadlines, and farm updates will appear here."
            />
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((n) => (
              <div
                key={n.id}
                className={`card-ae flex items-start justify-between gap-4 ${
                  !n.is_read ? 'border-brand-500/60' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-500/15 text-brand-500 flex items-center justify-center shrink-0">
                    <Bell size={16} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-[var(--text-primary)]">{n.title}</h3>
                      {!n.is_read && <Badge variant="success">New</Badge>}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{n.message}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                  {getTimeAgo(n.created_at)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
