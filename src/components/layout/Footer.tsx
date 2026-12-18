import Link from 'next/link'
import AELogo from '@/components/ui/AELogo'

export default function Footer() {
  return (
    <footer className="ae-scene dark border-t border-gold-500/30 text-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <AELogo size={40} variant="full" />
            <p className="mt-4 text-sm text-brand-300/80 max-w-sm leading-relaxed">
              Smart Farming. Stronger Farmers. Safer Agriculture. A digital agriculture ecosystem
              connecting Andhra Pradesh farmers with AI guidance, government schemes, weather alerts,
              and transparent market intelligence.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm text-brand-300/80">
              <li><Link href="/dashboard" className="hover:text-gold-300 transition-colors">Dashboard</Link></li>
              <li><Link href="/ai-assistant" className="hover:text-gold-300 transition-colors">AI Assistant</Link></li>
              <li><Link href="/schemes" className="hover:text-gold-300 transition-colors">Government Schemes</Link></li>
              <li><Link href="/market" className="hover:text-gold-300 transition-colors">Mandi Prices</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Farmers</h4>
            <ul className="space-y-2.5 text-sm text-brand-300/80">
              <li><Link href="/farms/add" className="hover:text-gold-300 transition-colors">Add Your Farm</Link></li>
              <li><Link href="/crop-advisor" className="hover:text-gold-300 transition-colors">Crop Advisor</Link></li>
              <li><Link href="/weather" className="hover:text-gold-300 transition-colors">Weather & Alerts</Link></li>
              <li><Link href="/community" className="hover:text-gold-300 transition-colors">Farmer Community</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm text-brand-300/80">
              <li><Link href="/#about" className="hover:text-gold-300 transition-colors">About Platform</Link></li>
              <li><Link href="/expert-support" className="hover:text-gold-300 transition-colors">Expert Support</Link></li>
              <li><Link href="/dashboard" className="hover:text-gold-300 transition-colors">Open Demo</Link></li>
              
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-brand-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-400/70">
          <p>&copy; {new Date().getFullYear()} Agriculture Ecosystem (AE). All rights reserved. &bull; <Link href="/privacy" className="hover:text-gold-300">Privacy</Link> &bull; <Link href="/terms" className="hover:text-gold-300">Terms</Link></p>
          <p>Built for Andhra Pradesh Farmers &bull; Telugu, English &amp; Hindi Support</p>
        </div>
      </div>
    </footer>
  )
}
