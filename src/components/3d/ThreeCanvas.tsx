'use client'

import { Component, type ReactNode } from 'react'

class ThreeErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

export function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
    )
  } catch {
    return false
  }
}

export default function ThreeCanvas({
  children,
  className = '',
  fallback,
}: {
  children: ReactNode
  className?: string
  fallback?: ReactNode
}) {
  const defaultFallback = fallback || (
    <div className="flex items-center justify-center rounded-ae bg-brand-950 text-brand-200 p-8 min-h-[360px]">
      <div className="text-center">
        <p className="font-semibold mb-1">3D View Unavailable</p>
        <p className="text-xs text-brand-400">
          Your browser or device does not support WebGL. Showing 2D planning fallback.
        </p>
      </div>
    </div>
  )

  return (
    <ThreeErrorBoundary fallback={defaultFallback}>
      <div className={className}>{children}</div>
    </ThreeErrorBoundary>
  )
}
