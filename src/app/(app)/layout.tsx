import AppShell from '@/components/layout/AppShell'

/** Demo app shell: no login, no database. Everything inside uses static data from src/lib/static-data.ts. */
export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>
}
