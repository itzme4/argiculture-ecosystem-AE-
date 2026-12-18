import Link from 'next/link'

export const metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      <div className="card-ae space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">Privacy Policy</h1>
        <p className="text-xs text-[var(--text-muted)]">Template - have it reviewed by a qualified lawyer (DPDP Act, 2023) before public launch.</p>
        <h2 className="font-bold text-[var(--text-primary)]">Demo build</h2>
        <p>This MVP demo uses sample data only. There are no accounts, no database and no AI service. Anything you type (farms, posts, listings, expenses) stays in your browser tab and disappears when you refresh.</p>
        <h2 className="font-bold text-[var(--text-primary)]">Third parties</h2>
        <p>Map tiles are loaded from the configured map provider. No personal data is sent to them.</p>
        <Link href="/" className="btn-secondary text-xs">Back to home</Link>
      </div>
    </main>
  )
}
