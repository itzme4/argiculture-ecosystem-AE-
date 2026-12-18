'use client'

import { create } from 'zustand'
import type { User } from '@/types'
import { DEMO_USER, NOTIFICATIONS } from '@/lib/static-data'

/** Static demo: the demo farmer is always "signed in". No authentication exists in this build. */
interface AuthState {
  user: User | null
  loading: boolean
  unread: number
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  setUnread: (n: number) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: DEMO_USER,
  loading: false,
  unread: NOTIFICATIONS.filter((n) => !n.isRead).length,
  setUser: (user) => set({ user, loading: false }),
  setLoading: (loading) => set({ loading }),
  setUnread: (unread) => set({ unread }),
}))
