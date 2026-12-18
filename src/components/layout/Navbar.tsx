'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '@/components/layout/ThemeProvider'
import { useTranslation } from '@/hooks/useTranslation'
import AELogo from '@/components/ui/AELogo'
import GetAccessLink from '@/components/ui/GetAccessLink'
import type { Language } from '@/types'

const NAV_LINKS = [
  { label: 'Demo', href: '/dashboard' },
  { label: 'Smart Field 3D', href: '/paddy-field' },
  { label: 'Features', href: '/#features' },
    { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

const LANGUAGES: Array<{ code: Language; label: string; short: string }> = [
  { code: 'te', label: 'తెలుగు', short: 'TE' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' },
]

/** Floating glass bar, always on the dark hero scene -> light-on-dark text. */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const { language, setLanguage, t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0]

  return (
    <nav className="fixed top-3 left-3 right-3 z-40 glass-card-dark !bg-[rgba(5,24,12,0.78)] !rounded-2xl text-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5">
            <AELogo size={34} variant="icon" />
            <div className="hidden sm:block">
              <span className="font-display font-bold text-white text-sm block leading-none">Agriculture Ecosystem</span>
              <span className="text-[10px] text-gold-400 font-semibold tracking-wide">ANDHRA PRADESH</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="relative text-brand-100 hover:text-gold-300 text-sm font-medium transition-colors group">
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-gold-300 border border-gold-400/40 hover:border-gold-300 transition-colors"
                aria-label="Select language"
                aria-expanded={langOpen}
              >
                {currentLang.short}
                <ChevronDown size={12} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 glass-card-dark !rounded-xl py-1 min-w-[130px] shadow-xl">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      className="w-full text-left px-4 py-2 text-sm text-brand-100 hover:bg-white/10 transition-colors"
                      onClick={() => { setLanguage(lang.code); setLangOpen(false) }}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={toggleTheme} className="p-2 rounded-full text-brand-100 hover:bg-white/10 transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} className="text-gold-400" /> : <Moon size={18} />}
            </button>

            <Link href="/dashboard" className="text-sm font-semibold text-brand-50 border border-white/30 rounded-xl hover:bg-white/10 px-4 py-2 transition-colors">Demo</Link>
            <GetAccessLink className="btn-accent text-sm !py-2 !px-5">{t('auth.get_access')}</GetAccessLink>
          </div>

          <button className="lg:hidden text-brand-100 p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="lg:hidden overflow-hidden border-t border-white/10" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="px-4 py-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="block text-brand-100 hover:text-gold-300 py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <Link href="/dashboard" className="btn-secondary !text-white text-sm !py-2.5" onClick={() => setMobileOpen(false)}>Demo</Link>
                <GetAccessLink className="btn-accent text-sm !py-2.5" onClick={() => setMobileOpen(false)}>{t('auth.get_access')}</GetAccessLink>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-2">
                  {LANGUAGES.map((lang) => (
                    <button key={lang.code} className={`px-3 py-1 rounded-full text-xs border transition-colors ${language === lang.code ? 'border-gold-400 text-gold-300 bg-gold-400/10' : 'border-white/20 text-brand-200'}`} onClick={() => setLanguage(lang.code)}>
                      {lang.short}
                    </button>
                  ))}
                </div>
                <button onClick={toggleTheme} className="p-2 rounded-full text-brand-100 border border-white/20" aria-label="Toggle theme">
                  {theme === 'dark' ? <Sun size={16} className="text-gold-400" /> : <Moon size={16} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
