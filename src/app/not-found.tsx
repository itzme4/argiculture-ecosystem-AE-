import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="card-ae max-w-md text-center space-y-4">
        <div className="font-display text-6xl font-bold gradient-text-accent">404</div>
        <h1 className="font-display text-xl font-bold">Page not found</h1>
        <p className="text-sm text-[var(--text-muted)]">The page you are looking for does not exist or was moved.</p>
        <Link href="/" className="btn-primary">Back to home</Link>
      </div>
    </div>
  )
}
