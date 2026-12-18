'use client'

import { motion } from 'framer-motion'
import AELogo from './AELogo'

export default function LoadingScreen({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="ae-scene fixed inset-0 z-50 flex flex-col items-center justify-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
        <AELogo size={80} animated variant="icon" />
      </motion.div>
      <p className="mt-6 text-brand-100 text-lg">{message}</p>
      <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-brand-500 via-gold-400 to-red-600"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>
    </div>
  )
}
