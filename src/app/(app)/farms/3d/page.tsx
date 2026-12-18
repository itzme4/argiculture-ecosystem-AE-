import { redirect } from 'next/navigation'

/** MVP 2: the 3D farm view was replaced by the 2D aerial view. Old links keep working. */
export default async function Farm3DRedirect({ searchParams }: { searchParams: Promise<{ farmId?: string }> }) {
  const { farmId } = await searchParams
  redirect(farmId ? `/farms/aerial?farmId=${encodeURIComponent(farmId)}` : '/farms/aerial')
}
