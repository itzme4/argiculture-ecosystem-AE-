/** Fixed, blurred purple / indigo / royal-red light field behind every glass surface. */
export default function AmbientBackground() {
  return (
    <div className="ae-ambient" aria-hidden="true">
      <div className="ae-blob ae-blob-brand" />
      <div className="ae-blob ae-blob-gold" />
      <div className="ae-blob ae-blob-red" />
      <div className="ae-blob ae-blob-brand2" />
    </div>
  )
}
