import Link from 'next/link'

export const metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      <div className="card-ae space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">Terms of Service</h1>
        <p className="text-xs text-[var(--text-muted)]">Template - have it reviewed by a qualified lawyer before public launch.</p>
        <h2 className="font-bold text-[var(--text-primary)]">Informational use only</h2>
        <p>AI answers, weather, mandi prices and scheme information are guidance, not professional agronomic, legal or financial advice. Always confirm scheme eligibility on official portals and consult your local Agriculture Officer or KVK before pesticide, fertiliser or investment decisions.</p>
        <h2 className="font-bold text-[var(--text-primary)]">Your content</h2>
        <p>You are responsible for community posts, jobs and equipment listings you publish. Do not post false, abusive or unlawful content. We may remove content that breaks these rules.</p>
        <h2 className="font-bold text-[var(--text-primary)]">Marketplace</h2>
        <p>Jobs and equipment rentals are arranged directly between users. The platform does not guarantee quality, payment or safety - verify the other party before paying or travelling.</p>
        <Link href="/" className="btn-secondary text-xs">Back to home</Link>
      </div>
    </main>
  )
}
