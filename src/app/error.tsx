'use client'

import { useEffect } from 'react'

export default function GlobalRouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="card-ae max-w-md text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-full bg-red-700/15 text-red-700 dark:text-red-300 flex items-center justify-center text-2xl font-bold">!</div>
        <h1 className="font-display text-xl font-bold">Something went wrong</h1>
        <p className="text-sm text-[var(--text-muted)]">We could not load this page. Your data is safe. Please try again.</p>
        <button onClick={reset} className="btn-primary">Try again</button>
      </div>
    </div>
  )
}
