export default function Loading() {
  return (
    <div className="p-8 space-y-4 max-w-5xl mx-auto">
      <div className="skeleton h-10 w-1/3" />
      <div className="skeleton h-40 w-full" />
      <div className="skeleton h-40 w-full" />
    </div>
  )
}
