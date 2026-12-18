'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, Bell } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import Sidebar from '@/components/layout/Sidebar'
import AELogo from '@/components/ui/AELogo'
import Badge from '@/components/ui/Badge'

/** Persistent shell for the static demo app (no auth, no database). */
export default function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const user = useAuthStore((s) => s.user)
  const unreadCount = useAuthStore((s) => s.unread)

  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <div className="min-h-screen flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 h-14 glass !rounded-none border-x-0 border-t-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="p-1.5 rounded-xl text-[var(--text-primary)]" aria-label="Open menu">
              <Menu size={22} />
            </button>
            <AELogo size={28} variant="icon" />
            <span className="font-display font-bold text-sm text-[var(--text-primary)]">Agriculture Ecosystem</span>
          </div>
          <div className="flex items-center gap-2">
            {user?.isDemo && <Badge variant="demo">DEMO</Badge>}
            <Link href="/notifications" className="relative p-2 rounded-full text-[var(--text-secondary)]" aria-label="Notifications">
              <Bell size={18} />
              {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-white/70" />}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Enter-only fade: an exit animation (AnimatePresence mode="wait") made every click wait for it to finish. */}
          <motion.div
            key={pathname}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
