'use client'

import { useState, type ReactNode } from 'react'

/** Shows a picture from /public/images/... and falls back to an icon if the file is missing. */
export default function ListingImage({ src, alt, fallback, className = 'h-40' }: { src?: string; alt: string; fallback: ReactNode; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={`${className} w-full rounded-xl bg-brand-500/10 border border-[var(--border-color)] flex items-center justify-center text-brand-600 dark:text-brand-300`}>{fallback}</div>
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`${className} w-full rounded-xl object-cover`} />
}
