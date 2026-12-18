'use client'

import { motion } from 'framer-motion'

interface AELogoProps {
  size?: number
  animated?: boolean
  variant?: 'icon' | 'full' | 'mono'
  className?: string
}

export default function AELogo({
  size = 48,
  animated = false,
  variant = 'icon',
  className = '',
}: AELogoProps) {
  const svgSize = size
  const fontSize = size * 0.38

  const iconSVG = (
    <svg
      width={svgSize}
      height={svgSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Agriculture Ecosystem logo"
      role="img"
    >
      <defs>
        {/* Main green gradient */}
        <linearGradient id="aeGradientMain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4fb56a" />
          <stop offset="60%" stopColor="#2f9a50" />
          <stop offset="100%" stopColor="#0f5f0f" />
        </linearGradient>
        {/* Inner glow */}
        <radialGradient id="aeInnerGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#4fb56a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0f2d0f" stopOpacity="0" />
        </radialGradient>
        {/* Gold gradient for leaf */}
        <linearGradient id="aeLeafGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#efb62e" />
          <stop offset="100%" stopColor="#f7cb5a" />
        </linearGradient>
        {/* Drop shadow */}
        <filter id="aeShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0f2d0f" floodOpacity="0.5" />
        </filter>
        {/* Mono gradient */}
        <linearGradient id="aeMonoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8f5e8" />
          <stop offset="100%" stopColor="#a8c8a8" />
        </linearGradient>
      </defs>

      {/* Outer ring with shadow */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="url(#aeGradientMain)"
        filter="url(#aeShadow)"
      />
      {/* Inner glow overlay */}
      <circle cx="50" cy="50" r="48" fill="url(#aeInnerGlow)" />
      {/* Subtle border ring */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
      />

      {/* Letter A */}
      <path
        d="M18 72 L32 28 L38 28 L44 48 L28 48 L26 54 L44 54 L46 72 Z M30 44 L38 44 L34 32 Z"
        fill="white"
        opacity="0.95"
      />

      {/* Letter E */}
      <path
        d="M54 28 L78 28 L78 34 L60 34 L60 46 L76 46 L76 52 L60 52 L60 66 L78 66 L78 72 L54 72 Z"
        fill="white"
        opacity="0.95"
      />

      {/* Leaf growing from center junction */}
      <path
        d="M48 42 C44 35, 38 30, 44 24 C48 20, 54 24, 54 30 C54 36, 50 40, 48 42 Z"
        fill="url(#aeLeafGradient)"
        opacity="0.95"
      />
      {/* Leaf vein */}
      <line x1="48" y1="42" x2="47" y2="25" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />

      {/* Small decorative dots */}
      <circle cx="15" cy="50" r="2" fill="rgba(255,255,255,0.3)" />
      <circle cx="85" cy="50" r="2" fill="rgba(255,255,255,0.3)" />
      <circle cx="50" cy="88" r="2" fill="rgba(255,255,255,0.3)" />
    </svg>
  )

  const monoSVG = (
    <svg width={svgSize} height={svgSize} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="48" fill="url(#aeMonoGradient)" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
      <path d="M18 72 L32 28 L38 28 L44 48 L28 48 L26 54 L44 54 L46 72 Z M30 44 L38 44 L34 32 Z" fill="#1f4a1f" />
      <path d="M54 28 L78 28 L78 34 L60 34 L60 46 L76 46 L76 52 L60 52 L60 66 L78 66 L78 72 L54 72 Z" fill="#1f4a1f" />
      <path d="M48 42 C44 35, 38 30, 44 24 C48 20, 54 24, 54 30 C54 36, 50 40, 48 42 Z" fill="#2f9a50" />
    </svg>
  )

  const icon = variant === 'mono' ? monoSVG : iconSVG

  if (animated) {
    return (
      <motion.div
        className={`inline-flex items-center gap-3 ${className}`}
        animate={{
          filter: [
            'drop-shadow(0 0 8px rgba(47, 154, 80,0.4))',
            'drop-shadow(0 0 20px rgba(47, 154, 80,0.8))',
            'drop-shadow(0 0 8px rgba(47, 154, 80,0.4))',
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {icon}
        {variant === 'full' && (
          <div>
            <div
              className="font-bold leading-tight"
              style={{
                fontSize: fontSize,
                background: 'linear-gradient(135deg, #4fb56a, #1f7d40)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Agriculture Ecosystem
            </div>
            <div className="text-xs text-brand-500 font-medium" style={{ fontSize: fontSize * 0.45 }}>
              Smart Farming
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {icon}
      {variant === 'full' && (
        <div>
          <div
            className="font-bold leading-tight"
            style={{
              fontSize: fontSize,
              background: 'linear-gradient(135deg, #4fb56a, #1f7d40)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Agriculture Ecosystem
          </div>
          <div className="text-brand-500 font-medium" style={{ fontSize: fontSize * 0.45 }}>
            Smart Farming
          </div>
        </div>
      )}
    </div>
  )
}
